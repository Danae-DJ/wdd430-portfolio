export { auth as proxy } from "@/auth";

export const config = {
  matcher: ["/projects/create", "/projects/:id/edit", "/login"],
};