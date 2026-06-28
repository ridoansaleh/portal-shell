<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const remoteRoot = ref(null)

let remoteApp = null

onMounted(async () => {
  const remoteModule = await import('remote_app/mount')

  const mount =
    remoteModule.mount ||
    remoteModule.default?.mount ||
    remoteModule.default

  if (typeof mount !== 'function') {
    throw new Error('remote_app/mount does not export a mount function')
  }

  remoteApp = mount(remoteRoot.value, {
    basePath: '/remote',
    initialPath: route.fullPath
  })
})

watch(
  () => route.fullPath,
  (newPath) => {
    if (remoteApp?.navigate) {
      remoteApp.navigate(newPath)
    }
  }
)

onBeforeUnmount(() => {
  if (remoteApp?.unmount) {
    remoteApp.unmount()
  }
})
</script>

<template>
  <div ref="remoteRoot"></div>
</template>