import TopBar from '../components/TopBar';
import { useUser } from '../hooks/useUser';
import { useDashboardStats } from '../hooks/useDashboard';

export default function Profile() {
  const { user, isLoading: userLoading } = useUser();
  const { stats, loading: statsLoading } = useDashboardStats();

  if (userLoading || statsLoading) {
    return (
      <div className="min-h-screen bg-background text-on-surface pb-28">
        <TopBar title="Profile" showSearch={false} showNotifications={false} />
        <main className="pt-24 px-6">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        </main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background text-on-surface pb-28">
        <TopBar title="Profile" showSearch={false} showNotifications={false} />
        <main className="pt-24 px-6">
          <div className="text-center">
            <p className="text-on-surface-variant">Please log in to view your profile.</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-on-surface pb-28">
      <TopBar title="Profile" showSearch={false} showNotifications={false} />
      <main className="pt-24 px-6">
        <section className="bg-surface rounded-[2rem] p-6 shadow-sm border border-outline/10">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-24 h-24 rounded-[2rem] bg-primary/10 text-primary grid place-items-center text-3xl font-black">
              {user.merchant_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-on-surface-variant text-sm uppercase tracking-[0.3em]">Account</p>
              <h1 className="font-headline font-extrabold text-3xl mt-2">{user.merchant_name}</h1>
              <p className="text-sm text-on-surface-variant mt-1">{user.store_name}</p>
            </div>
          </div>
        </section>

        <section className="mt-6 space-y-4">
          <div className="bg-surface rounded-[2rem] p-5 shadow-sm border border-outline/10">
            <h2 className="font-bold text-lg text-on-surface mb-3">Account Details</h2>
            <div className="space-y-3 text-sm text-on-surface-variant">
              <div className="flex justify-between">
                <span>Name</span>
                <span className="text-on-surface">{user.merchant_name}</span>
              </div>
              <div className="flex justify-between">
                <span>Email</span>
                <span className="text-on-surface">{user.email}</span>
              </div>
              <div className="flex justify-between">
                <span>Store</span>
                <span className="text-on-surface">{user.store_name}</span>
              </div>
              <div className="flex justify-between">
                <span>Role</span>
                <span className="text-on-surface">Admin</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface rounded-[2rem] p-5 shadow-sm border border-outline/10">
              <p className="text-on-surface-variant text-sm">Products Managed</p>
              <p className="font-headline font-bold text-2xl mt-2">{stats.totalProducts}</p>
            </div>
            <div className="bg-surface rounded-[2rem] p-5 shadow-sm border border-outline/10">
              <p className="text-on-surface-variant text-sm">Categories</p>
              <p className="font-headline font-bold text-2xl mt-2">{stats.totalCategories}</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
