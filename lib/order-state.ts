/**
 * Plain (non-"use server") module for the order form's state shape.
 * Kept separate from app/actions.ts because a "use server" file may only
 * export async functions — exporting this object from there would turn it
 * into a server-action reference on the client.
 */
export interface OrderState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Record<string, string>;
}

export const initialOrderState: OrderState = { status: "idle", message: "" };
