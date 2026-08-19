<template>
    <div class="admin-shell">
        <aside>
            <RouterLink class="admin-brand" to="/">
                <span>TS</span>
                <strong>Forum Admin</strong>
            </RouterLink>
            <nav aria-label="管理导航">
                <RouterLink to="/">概览</RouterLink>
            </nav>
        </aside>
        <main>
            <header class="topbar">
                <span>管理控制台</span>
                <span class="environment">Development</span>
            </header>
            <RouterView />
        </main>
    </div>
</template>
