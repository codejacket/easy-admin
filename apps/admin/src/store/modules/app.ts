export const useAppStore = defineStore('app', () => {
  const state = reactive({
    collapse: false,
    tabFullscreen: false,
    showSettings: false,
    showLockScreen: false,
  })

  return {
    ...toRefs(state),
  }
})
