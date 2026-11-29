import { Suspense } from "react";
import Link from "next/link";
import NavLinks from "./NavLinks";
import { auth } from "@/auth";
import { logout } from "@/app/login/actions";

export default async function Header() {
  const session = await auth();

  return (
    <header className="bg-blue-600 py-4 text-white shadow-md">
      <div id="header-title" className="text-2xl font-bold">
        Danae De La Cruz
      </div>

      <Suspense fallback={<nav aria-label="Primary" />}>
        <NavLinks />
      </Suspense>

      <div className="mt-4">
        {session?.user ? (
          <form action={logout}>
            <button type="submit" className="underline">
              Sign Out
            </button>
          </form>
        ) : (
          <Link href="/login" className="underline">
            Sign In
          </Link>
        )}
      </div>
    </header>
  );
}

/*
notas importantes:
auth() consulta la sesión actual.
session?.user comprueba si existe un usuario autenticado.
Si existe, muestra un formulario que ejecuta logout.
Si no existe, muestra el enlace a /login.
*/