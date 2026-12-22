"use client";

import { useState } from "react";

import { useAppForm } from "@/shared/forms";
import { useCreateScopeMutation } from "@/features/scope/api/scope.queries";
import { createScopeSchema, type CreateScopeFormValues } from "@/features/scope/scope.schema";
import { useErrorText } from "@/shared/i18n";

export function useScopeFormDialog(tenantId: string, onOpenChange: (open: boolean) => void) {
  const errorText = useErrorText();
  const form = useAppForm(createScopeSchema, {
    defaultValues: { code: "", name: "", description: "" },
  });
  const [parentScopeId, setParentScopeId] = useState<string | null>(null);
  const createScopeMutation = useCreateScopeMutation(tenantId);

  const onSubmit = async (values: CreateScopeFormValues) => {
    try {
      await createScopeMutation.mutateAsync({
        parentScopeId,
        code: values.code,
        name: values.name,
        description: values.description || undefined,
      });
      form.reset();
      setParentScopeId(null);
      onOpenChange(false);
    } catch {
      // surfaced via errorMessage below
    }
  };

  const errorMessage = errorText(createScopeMutation.error);

  return {
    form,
    onSubmit,
    parentScopeId,
    setParentScopeId,
    isSubmitting: createScopeMutation.isPending,
    errorMessage,
  };
}
