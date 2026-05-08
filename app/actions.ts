"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { TaskPriority, TaskStatus } from "@/lib/constants";
import { createTask, createTaskFromNaturalText, softDeleteTask, updateTask } from "@/lib/tasks";
export async function createManualTask(formData: FormData) {
  await createTask({ title: String(formData.get("title") || ""), description: String(formData.get("description") || "") || null, category: String(formData.get("category") || "Other"), priority: String(formData.get("priority") || TaskPriority.MEDIUM) as TaskPriority, status: String(formData.get("status") || TaskStatus.PENDING) as TaskStatus, dueDate: String(formData.get("dueDate") || "") || null, reminderTime: String(formData.get("reminderTime") || "") || null, reminderMode: String(formData.get("reminderMode") || "") || null });
  revalidatePath("/"); redirect("/tasks");
}
export async function createNaturalTask(formData: FormData) {
  const text = String(formData.get("text") || "").trim(); if (text) await createTaskFromNaturalText(text);
  revalidatePath("/"); redirect("/tasks");
}
export async function updateManualTask(formData: FormData) {
  const id = String(formData.get("id") || "");
  await updateTask(id, {
    title: String(formData.get("title") || ""),
    description: String(formData.get("description") || "") || null,
    category: String(formData.get("category") || "Other"),
    priority: String(formData.get("priority") || TaskPriority.MEDIUM) as TaskPriority,
    status: String(formData.get("status") || TaskStatus.PENDING) as TaskStatus,
    dueDate: String(formData.get("dueDate") || "") || null,
    reminderTime: String(formData.get("reminderTime") || "") || null,
    reminderMode: String(formData.get("reminderMode") || "") || null,
  });
  revalidatePath("/");
  revalidatePath("/tasks");
  revalidatePath(`/tasks/${id}`);
  redirect(`/tasks/${id}`);
}
export async function changeStatus(formData: FormData) {
  const id = String(formData.get("id")); const status = String(formData.get("status")) as TaskStatus;
  await updateTask(id, { status }); revalidatePath("/"); revalidatePath("/tasks"); revalidatePath(`/tasks/${id}`);
}
export async function deleteTask(formData: FormData) {
  const id = String(formData.get("id")); await softDeleteTask(id);
  revalidatePath("/"); revalidatePath("/tasks"); redirect("/tasks");
}
