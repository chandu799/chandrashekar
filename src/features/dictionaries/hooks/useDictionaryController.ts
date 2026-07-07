"use client";

import { useCallback, useState } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import type {
  DictionaryItem,
  DictionaryService,
  PaginatedResult,
} from "../types";
import { useDictionaryState, type DictionaryState } from "./useDictionaryState";

export interface DictionaryControllerConfig<TItem extends DictionaryItem> {
  /** Stable react-query key root, e.g. "product-categories". */
  queryKey: string;
  service: DictionaryService<TItem>;
  /** Returns an error message, or null when the name is valid. */
  validateName: (name: string) => string | null;
  pageSize?: number;
}

export interface CreateController {
  value: string;
  setValue: (value: string) => void;
  error: string | null;
  isPending: boolean;
  submit: () => void;
}

export interface EditingController<TItem> {
  editingId: string | null;
  value: string;
  setValue: (value: string) => void;
  error: string | null;
  isPending: boolean;
  start: (item: TItem) => void;
  cancel: () => void;
  save: () => void;
}

export interface DeletionController<TItem> {
  target: TItem | null;
  isPending: boolean;
  request: (item: TItem) => void;
  cancel: () => void;
  confirm: () => void;
}

export interface DictionaryController<TItem extends DictionaryItem> {
  state: DictionaryState;
  data: PaginatedResult<TItem> | undefined;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  refetch: () => void;
  create: CreateController;
  editing: EditingController<TItem>;
  deletion: DeletionController<TItem>;
}

/**
 * Generic orchestrator that wires a {@link DictionaryService} to react-query
 * plus the shared query/edit/delete UI state. A concrete dictionary feature
 * only supplies a service, a query key and name validation.
 */
export function useDictionaryController<TItem extends DictionaryItem>(
  config: DictionaryControllerConfig<TItem>,
): DictionaryController<TItem> {
  const { queryKey, service, validateName, pageSize } = config;
  const queryClient = useQueryClient();
  const state = useDictionaryState({ pageSize });

  const listQuery = useQuery({
    queryKey: [queryKey, state.queryParams],
    queryFn: () => service.list(state.queryParams),
    placeholderData: (previous) => previous,
  });

  const invalidate = useCallback(
    () => queryClient.invalidateQueries({ queryKey: [queryKey] }),
    [queryClient, queryKey],
  );

  // ----- Create -------------------------------------------------------------
  const [createValue, setCreateValue] = useState("");
  const [createError, setCreateError] = useState<string | null>(null);

  const createMutation = useMutation({
    mutationFn: (name: string) => service.create({ name: name.trim() }),
    onSuccess: () => {
      setCreateValue("");
      setCreateError(null);
      state.setPage(1);
      void invalidate();
    },
    onError: (error: Error) => setCreateError(error.message),
  });

  const submitCreate = useCallback(() => {
    const validationError = validateName(createValue);
    if (validationError) {
      setCreateError(validationError);
      return;
    }
    createMutation.mutate(createValue);
  }, [createMutation, createValue, validateName]);

  // ----- Inline edit --------------------------------------------------------
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");
  const [editingError, setEditingError] = useState<string | null>(null);

  const updateMutation = useMutation({
    mutationFn: (input: { id: string; name: string }) =>
      service.update({ id: input.id, name: input.name.trim() }),
    onSuccess: () => {
      setEditingId(null);
      setEditingValue("");
      setEditingError(null);
      void invalidate();
    },
    onError: (error: Error) => setEditingError(error.message),
  });

  const startEdit = useCallback((item: TItem) => {
    setEditingId(item.id);
    setEditingValue(item.name);
    setEditingError(null);
  }, []);

  const cancelEdit = useCallback(() => {
    setEditingId(null);
    setEditingValue("");
    setEditingError(null);
  }, []);

  const saveEdit = useCallback(() => {
    if (editingId === null) return;
    const validationError = validateName(editingValue);
    if (validationError) {
      setEditingError(validationError);
      return;
    }
    updateMutation.mutate({ id: editingId, name: editingValue });
  }, [editingId, editingValue, updateMutation, validateName]);

  // ----- Delete -------------------------------------------------------------
  const [deleteTarget, setDeleteTarget] = useState<TItem | null>(null);

  const deleteMutation = useMutation({
    mutationFn: (id: string) => service.remove(id),
    onSuccess: () => {
      setDeleteTarget(null);
      void invalidate();
    },
  });

  const confirmDelete = useCallback(() => {
    if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
  }, [deleteMutation, deleteTarget]);

  return {
    state,
    data: listQuery.data,
    isLoading: listQuery.isLoading,
    isFetching: listQuery.isFetching,
    isError: listQuery.isError,
    refetch: () => void listQuery.refetch(),
    create: {
      value: createValue,
      setValue: (value) => {
        setCreateValue(value);
        if (createError) setCreateError(null);
      },
      error: createError,
      isPending: createMutation.isPending,
      submit: submitCreate,
    },
    editing: {
      editingId,
      value: editingValue,
      setValue: (value) => {
        setEditingValue(value);
        if (editingError) setEditingError(null);
      },
      error: editingError,
      isPending: updateMutation.isPending,
      start: startEdit,
      cancel: cancelEdit,
      save: saveEdit,
    },
    deletion: {
      target: deleteTarget,
      isPending: deleteMutation.isPending,
      request: setDeleteTarget,
      cancel: () => setDeleteTarget(null),
      confirm: confirmDelete,
    },
  };
}
