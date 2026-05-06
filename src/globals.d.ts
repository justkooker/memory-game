export {}

declare global {
  interface Window {
    __loaderInterval?: ReturnType<typeof setInterval>
  }
}
