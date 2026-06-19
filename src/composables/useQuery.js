import { ref } from 'vue'
import { toast } from 'vue-sonner'

const useQuery = (url) => {
  const isLoading = ref(true)
  const error = ref(null)
  const data = ref(null)

  const getData = async () => {
    try {
      const res = await fetch(url)
      if (!res.ok) {
        throw new Error('error')
      }
      const formattedRes = await res.json()
      data.value = formattedRes
    } catch (err) {
      console.log(err)
      toast.error('something went wrong')
      error.value = err.message
    } finally {
      isLoading.value = false
    }
  }

  getData()

  return { isLoading, error, data, getData }
}

export default useQuery
