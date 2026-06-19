import { ref, watch } from 'vue'

const useLocalStorage = (key, defaultVal) => {
  let initial
  const stored = localStorage.getItem(key)
  initial = stored ? JSON.parse(stored) : defaultVal
  const state = ref(initial)
  watch(
    state,
    (value) => {
      localStorage.setItem(key, JSON.stringify(value))
    },
    { deep: true },
  )

  return state
}
export default useLocalStorage
