<!-- components/ContactForm.vue -->
<template>
  <form @submit.prevent="send" class="space-y-5 font-montserrat">
    <div class="grid grid-cols-1 gap-5 md:grid-cols-2">
      <!-- Full Name -->
      <div>
        <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">Full name</label>
        <input
            type="text"
            v-model="form.fullname"
            class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-secondary transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
            placeholder="Jane & John"
            @blur="v$.fullname.$touch()"
        />
        <p v-if="v$.fullname.$error" class="mt-1 text-xs text-red-500">
          {{ v$.fullname.$errors[0].$message }}
        </p>
      </div>

      <!-- Email -->
      <div>
        <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">Email</label>
        <input
            type="email"
            v-model="form.email"
            class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-secondary transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
            placeholder="you@example.com"
            @blur="v$.email.$touch()"
        />
        <p v-if="v$.email.$error" class="mt-1 text-xs text-red-500">
          {{ v$.email.$errors[0].$message }}
        </p>
      </div>

      <!-- Subject -->
      <div class="md:col-span-2">
        <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">Subject</label>
        <input
            type="text"
            v-model="form.subject"
            class="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-secondary transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
            placeholder="Wedding date & venue"
            @blur="v$.subject.$touch()"
        />
        <p v-if="v$.subject.$error" class="mt-1 text-xs text-red-500">
          {{ v$.subject.$errors[0].$message }}
        </p>
      </div>

      <!-- Message -->
      <div class="md:col-span-2">
        <label class="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-500">Message</label>
        <textarea
            v-model="form.message"
            rows="4"
            class="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-secondary transition-colors focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10"
            placeholder="Tell us about your day..."
            @blur="v$.message.$touch()"
        ></textarea>
        <p v-if="v$.message.$error" class="mt-1 text-xs text-red-500">
          {{ v$.message.$errors[0].$message }}
        </p>
      </div>

      <!-- GDPR Acceptance -->
      <div class="md:col-span-2">
        <label class="flex items-start gap-3">
          <input
              type="checkbox"
              v-model="form.gdprAccepted"
              class="mt-0.5 h-4 w-4 shrink-0 rounded border-gray-300 text-primary focus:ring-primary/30"
              @blur="v$.gdprAccepted.$touch()"
          />
          <span class="text-xs leading-relaxed text-gray-500">
            I have read the
            <button type="button" class="font-semibold text-primary underline underline-offset-2" @click.prevent="openPolicy('privacy')">Privacy Policy</button>
            and I accept the processing of my data under the European Regulation GDPR 679/2016
          </span>
        </label>
        <p v-if="v$.gdprAccepted.$error" class="mt-1 text-xs text-red-500">
          {{ v$.gdprAccepted.$errors[0].$message }}
        </p>
      </div>
    </div>

    <!-- Submit Button -->
    <button
        type="submit"
        class="inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-all hover:scale-[1.02] hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
        :disabled="isLoading || v$.$invalid"
    >
      {{ isLoading ? 'Sending...' : 'Send message' }}
      <font-awesome-icon v-if="!isLoading" icon="fa-solid fa-paper-plane" class="text-xs" />
    </button>

    <RecaptchaNotice class="text-center" />

    <!-- Status Messages -->
    <div v-if="status && status !== 'loading'">
      <div v-if="status === 'consent'" class="rounded-xl bg-amber-50 p-4 text-center text-sm text-amber-800">
        <p>To send the form you need to accept Google reCAPTCHA cookies (spam protection).</p>
        <button type="button" class="mt-3 rounded-full bg-night px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-primary" @click="openCookieSettings">
          Cookie settings
        </button>
      </div>
      <p v-if="status === 'success'" class="rounded-xl bg-green-50 p-4 text-center text-sm text-green-700">
        Message sent successfully! We'll get back to you soon.
      </p>
      <p v-if="status === 'error'" class="rounded-xl bg-red-50 p-4 text-center text-sm text-red-700">
        Something went wrong sending your message. Please try again.
      </p>
    </div>
  </form>
</template>

<script setup>
import {computed, reactive, ref} from 'vue'
import {useRuntimeConfig} from 'nuxt/app'
import {useVuelidate} from '@vuelidate/core'
import {email, minLength, required} from '@vuelidate/validators'
import axios from 'axios'



const config = useRuntimeConfig()
const { getToken, openSettings: openCookieSettings } = useRecaptcha()
const { open: openPolicy } = usePolicyModal()

const form = reactive({
  fullname: '',
  email: '',
  subject: '',
  message: '',
  gdprAccepted: false
})

// Define validation rules
const rules = computed(() => ({
  fullname: {
    required,
    minLength: minLength(4),
    $message: {
      required: 'Full name is required',
      minLength: 'Full name must be at least 4 characters long'
    }
  },
  email: {
    required,
    email,
    $message: {
      required: 'Email is required',
      email: 'Please enter a valid email address'
    }
  },
  subject: {
    required,
    minLength: minLength(4),
    $message: {
      required: 'Subject is required',
      minLength: 'Subject must be at least 4 characters long'
    }
  },
  message: {
    required,
    minLength: minLength(4),
    $message: {
      required: 'Message is required',
      minLength: 'Message must be at least 4 characters long'
    }
  },
  gdprAccepted: {
    required: value => value === true,
    $message: {
      required: 'You must accept the GDPR conditions to proceed'
    }
  }
}))

// Create vuelidate object
const v$ = useVuelidate(rules, form)

const status = ref('')
const isLoading = ref(false)

const send = async () => {
  const isValid = await v$.value.$validate()
  if (!isValid) return

  try {
    isLoading.value = true
    status.value = ''

    // Google reCAPTCHA v3: needs the visitor's consent to Google's cookies.
    const token = await getToken('contact')

    const data = {
      sender: config.public.contactMailSender,
      receiver: config.public.contactMailReceiver,
      namesender: 'Contact Form Wedding Deejay',
      name: form.fullname,
      email: form.email,
      subject: form.subject,
      message: form.message,
      ...(token ? { recaptcha: token } : {})
    }

    const formData = new URLSearchParams()
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value)
    })

    await axios.post(config.public.formEndpoint, formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      }
    })

    status.value = 'success'
    // Reset form
    Object.keys(form).forEach(key => form[key] = key === 'gdprAccepted' ? false : '')
    v$.value.$reset() // Reset validation state
  } catch (error) {
    if (error instanceof RecaptchaConsentError) {
      status.value = 'consent'
      return
    }
    console.error('Send error:', error)
    status.value = 'error'
  } finally {
    isLoading.value = false
  }
}


</script>