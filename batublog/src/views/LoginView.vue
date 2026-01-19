<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-md">
      <h2 class="mb-6 text-center text-2xl font-bold text-gray-800">Login</h2>
      <form @submit.prevent="login" class="space-y-4">
        <div>
          <label for="email" class="block text-sm font-medium text-gray-700">Email</label>
          <input
            v-model="email"
            type="email"
            id="email"
            class="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
          <input
            v-model="password"
            type="password"
            id="password"
            class="mt-1 block w-full rounded-md border border-gray-300 p-2 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            placeholder="••••••••"
          />
        </div>

        <div v-if="errMsg" class="text-center text-red-500 text-sm">
          {{ errMsg }}
        </div>

        <button
          type="submit"
          class="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Sign In
        </button>
      </form>
      <p class="mt-4 text-center text-sm text-gray-600">
        Don't have an account?
        <router-link to="/sign-up" class="font-medium text-blue-600 hover:text-blue-500">
          Sign up
        </router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../Firebase/config'

const email = ref('')
const password = ref('')
const errMsg = ref('')
const router = useRouter()

const login = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (error) {
    switch (error.code) {
      case 'auth/invalid-email':
        errMsg.value = 'البريد الإلكتروني غير صحيح'
        break
      case 'auth/user-not-found':
        errMsg.value = 'لا يوجد حساب بهذا البريد'
        break
      case 'auth/wrong-password':
        errMsg.value = 'كلمة المرور غير صحيحة'
        break
      default:
        errMsg.value = 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
        break
    }
  }
}
</script>

<style scoped>
/* No extra CSS needed, using pure Tailwind */
</style>
