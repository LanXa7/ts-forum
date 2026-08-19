<template>
    <div class="app-shell">
        <header class="site-header">
            <RouterLink class="brand" to="/">TS Forum</RouterLink>
            <nav aria-label="主导航">
                <RouterLink to="/">论坛首页</RouterLink>
            </nav>
        </header>
        <main>
            <RouterView />
        </main>
    </div>
</template>
