<template>
  <div class="shell">
    <h1>Portal Shell</h1>

    <nav class="shell-nav">
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
      <RouterLink to="/remote">Remote App</RouterLink>
      <RouterLink to="/remote/users">Remote Users</RouterLink>
      <RouterLink to="/remote/settings">Remote Settings</RouterLink>
    </nav>

    <main class="shell-content">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.shell {
  font-family: Arial, sans-serif;
  padding: 32px;
}

.shell-nav {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.shell-nav a {
  color: #2c3e50;
  text-decoration: none;
}

.shell-nav a.router-link-active {
  color: #42b883;
  font-weight: bold;
}

.shell-content {
  padding-top: 16px;
}
</style>