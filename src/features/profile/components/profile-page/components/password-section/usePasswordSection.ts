"use client";

import * as React from "react";

/** The password form is hidden until the user explicitly asks to change it — see docs/decisions/README.md's profile entry. */
export function usePasswordSection() {
  const [isEditing, setIsEditing] = React.useState(false);

  return {
    isEditing,
    startEditing: () => setIsEditing(true),
    stopEditing: () => setIsEditing(false),
  };
}
