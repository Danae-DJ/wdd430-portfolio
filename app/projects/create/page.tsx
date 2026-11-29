import { Suspense } from 'react';
import CreateProjectForm from '@/components/CreateProjectForm';
import { requireOwnerSession } from '@/lib/auth-helpers';

export default function CreateProjectPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <CreateProjectContent />
    </Suspense>
  );
}

async function CreateProjectContent() {
  await requireOwnerSession();

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">
        Create a New Project
      </h1>

      <CreateProjectForm />
    </main>
  );
}
