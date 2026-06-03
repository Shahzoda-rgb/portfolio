<template>
  <footer class="relative bg-gray-900/80 border-t border-blue-500/20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Brand -->
            <div class="md:col-span-2">
                <div class="text-2xl font-bold bg-linear-to-r from-blue-400 
                to-cyan-400 bg-clip-text text-transparent mb-4">
                    WebDeveloper.Shahzoda
                </div>
                <p class="text-blue-200 text-sm leading-relaxed max-w-md">
                    Building modern and user-friendly web experiences.
                </p>
            </div>
            <!-- Link Icons -->
            <div class="flex gap-4">
                <a href="https://t.me/kushmokova" target="_blank" 
                class="inline-flex items-center justify-center
                text-blue-400 hover:text-blue-500 transition-colors">
                    <Icon icon="simple-icons:telegram" width="25" />
                </a>
                <a href="https://instagram.com/kushmokova_" target="_blank"
                class="inline-flex items-center justify-center
                text-blue-400 hover:text-blue-500 transition-colors">
                    <Icon icon="simple-icons:instagram" width="25" />
                </a>
                <a href="https://threads.net/@kushmokova_" target="_blank"
                class="inline-flex items-center justify-center
                text-blue-400 hover:text-blue-500 transition-colors">
                    <Icon icon="simple-icons:threads" width="25" />
                </a>
                <a href="https://github.com/shahzoda-rgb" target="_blank"
                class="inline-flex items-center justify-center
                text-blue-400 hover:text-blue-500 transition-colors">
                    <Icon icon="simple-icons:github" width="25" />
                </a>
            </div>
        </div>
        <!-- Bottom Bar -->
        <div class="border-t border-blue-500/20 mt-8 pt-8 flex flex-col 
        md:flex-row justify-center items-center">
            <p class="text-blue-300 text-sm">
                ©2026 Shahzoda Kushmokova. All rights reserved.
            </p>
        </div>
    </div>
  </footer>
</template>

<script setup>
import { Icon } from '@iconify/vue'
</script>