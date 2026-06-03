<template>
  <section class="relative py-20 overflow-hidden" id="contact">
    <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center m-16" data-aos="fade-up">
        <h2 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Get In
          <span
            class="text-transparent bg-clip-text bg-linear-to-r 
            from-blue-400 to-cyan-400">
            Touch
          </span>
        </h2>
        <p class="text-blue-200 text-lg">
          Let's work together on your next project
        </p>
      </div>
      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Contact Info -->
        <div data-aos="fade-right">
          <h3 class="text-2xl font-bold text-white mb-6">
            Contact Information
          </h3>
          <div class="space-y-6">
            <div class="flex items-center gap-4">
              <EnvelopeIcon class="w-6 h-6 text-blue-400" />
              <div>
                <p class="text-white font-semibold">Email</p>
                <a href="mailto:shahzodakushmokovazokhirovnaaa@gmail.com"
                class="text-blue-200 hover:text-blue-400">shahzodakushmokova<br>zokhirovnaaa@gmail.com</a>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <PhoneIcon class="w-6 h-6 text-blue-400" />
              <div>
                <p class="text-white font-semibold">Phone</p>
                <a href="tel:+998978896070" 
                class="text-blue-200 hover:text-blue-400">+998 97 889 60 70</a>
              </div>
            </div>
            <div class="flex items-center gap-4">
              <MapPinIcon class="w-6 h-6 text-blue-400" />
              <div>
                <p class="text-white font-semibold">Location</p>
                <p class="text-blue-200 hover:text-blue-400">
                  Toshkent, Uzbekistan
                </p>
              </div>
            </div>
          </div>
        </div>
        <!-- Contact Form -->
        <div data-aos="fade-left">
          <form class="space-y-6">
            <div class="grid sm:grid-cols-2 gap-6">
              <div>
                <label class="text-white text-sm font-medium mb-2 block">
                  Name
                </label>
                <input
                  type="text"
                  class="w-full bg-gray-800/50 border border-blue-500/30 
                  rounded-xl px-4 py-3 text-white placeholder-blue-300 
                  focus:border-blue-400 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label class="text-white text-sm font-medium mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  class="w-full bg-gray-800/50 border border-blue-500/30 
                  rounded-xl px-4 py-3 text-white placeholder-blue-300 
                  focus:border-blue-400 focus:outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label class="text-white text-sm font-medium mb-2 block">
                Message
              </label>
              <textarea
                rows="2"
                class="w-full bg-gray-800/50 border border-blue-500/30 
                rounded-xl px-4 py-3 text-white placeholder-blue-300 
                focus:border-blue-400 focus:outline-none transition-all">
              </textarea>
            </div>
            <button
              type="submit"
              class="w-full bg-linear-to-r from-blue-500 to-cyan-500 
              text-white font-semibold py-3 rounded-xl hover:shadow-lg 
              hover:shadow-blue-500/25 transition-all duration-300">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import {
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
  ChatBubbleLeftRightIcon,
  UserGroupIcon,
  ShareIcon,
} from "@heroicons/vue/16/solid";
</script>  