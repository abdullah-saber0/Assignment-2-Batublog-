<script setup>
import { ref } from 'vue'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../Firebase/config'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref(null)
const confirmPassword = ref(null)
const ErrMessage = ref(null)
const password = ref('')

const signUp = async () => {
  if (email.value == null) {
    ErrMessage.value = 'البريد الالكتروني مطلوب'
    return
  }
  if (password.value == null) {
    ErrMessage.value = 'كلمة المرور مطلوبة'
    return
  }
  if (confirmPassword.value == null) {
    ErrMessage.value = 'تأكيد كلمة المرور مطلوب'
    return
  }
  console.log('signUp')
  await createUserWithEmailAndPassword(auth, email.value, password.value)
  router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-50">
    <div class="w-full max-w-md rounded-xl bg-white p-8 shadow-lg ring-1 ring-gray-900/5">
      <div class="text-center">
        <h2 class="text-3xl font-bold tracking-tight text-gray-900">Create an account</h2>
        <p class="mt-2 text-sm text-gray-600">Join us to start your journey</p>
      </div>

      <form @submit.prevent="signUp" class="mt-8 space-y-6">
        <div class="space-y-4">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-700">Email address</label>
            <input
              v-model="email"
              type="email"
              id="email"
              class="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
            <input
              v-model="password"
              type="password"
              id="password"
              class="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label for="confirm-password" class="block text-sm font-medium text-gray-700"
              >Confirm Password</label
            >
            <input
              v-model="confirmPassword"
              type="password"
              id="confirm-password"
              class="mt-1 block w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              placeholder="••••••••"
            />
          </div>
          <div></div>
        </div>

        <div class="flex items-center">
          <input
            id="terms"
            name="terms"
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label for="terms" class="ml-2 block text-sm text-gray-900">
            I agree to the
            <a href="#" class="font-medium text-indigo-600 hover:text-indigo-500">Terms</a>
            and
            <a href="#" class="font-medium text-indigo-600 hover:text-indigo-500">Privacy Policy</a>
          </label>
        </div>

        <div v-if="ErrMessage" class="text-red-500 text-sm text-center">
          {{ ErrMessage }}
        </div>

        <button
          type="submit"
          class="flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors duration-200"
        >
          Sign up
        </button>
      </form>

      <p class="mt-8 text-center text-sm text-gray-600">
        Already have an account?
        <router-link to="/login" class="font-medium text-indigo-600 hover:text-indigo-500">
          Sign in
        </router-link>
      </p>
    </div>
  </div>
</template>

<style scoped></style>
