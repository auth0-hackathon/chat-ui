export default function SettingsPage() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
        Settings
      </h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Manage your account and preferences.
      </p>
      <div className="mt-8 space-y-6">
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Account
          </h2>
          <div className="mt-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Account settings will be available here.
            </p>
          </div>
        </section>
        <section>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Notifications
          </h2>
          <div className="mt-3 rounded-lg border border-zinc-200 p-4 dark:border-zinc-700">
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              Notification preferences will be available here.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
