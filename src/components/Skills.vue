<template>
  <section class="relative py-20 overflow-hidden" id="skills">
    <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
          My
          <span class="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-400">
            Skills
          </span>
        </h2>
        <p class="text-blue-200 text-lg max-w-2xl mx-auto mt-4">
          My technical expertise and professional journey
        </p>
      </div>
      <div class="grid lg:grid-cols-2 gap-12 lg:gap-40">
        <div data-aos="fade-right">
          <h3 class="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            Skill Proficiency
          </h3>
          <div class="space-y-6">
            <div class="group"
            v-for="skill in skills" :key="skill.id">
              <div class="flex items-center justify-between mb-3">
                <span class="text-blue-200 font-semibold flex items-center gap-2">
                  <Icon :icon="skill.icon" class="w-5 h-5" :class="skill.iconColor" />
                  {{ skill.title }}
                </span>
                <span :class="skill.percentageColor + ' font-semibold'">
                  {{ skill.percentage }}%
                </span>
              </div>
              <div class="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-1000 group-hover:scale-105"
                :class="skill.gradient"
                :style="{width: skill.percentage + '%'}">
                </div>
              </div>
            </div>
          </div>
        </div>
        <div data-aos="fade-left">
          <h3 class="text-2xl font-bold text-white mb-8 flex items-center">
            Tech Stack
          </h3>
          <div class="max-w-[350px] grid grid-cols-4 lg:grid-cols-4 gap-9 pt-3">
            <Icon icon="simple-icons:javascript" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-yellow-300
            text-blue-300 hover:text-yellow-300 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:typescript" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-blue-400 
            text-blue-300 hover:text-blue-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:vuedotjs" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-cyan-600 
            text-blue-300 hover:text-cyan-600 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:nuxtdotjs" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-blue-400 
            text-blue-300 hover:text-teal-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>

            <Icon icon="simple-icons:css3" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-blue-500 
            text-blue-300 hover:text-blue-500 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:sass" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-pink-400 
            text-blue-300 hover:text-pink-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:tailwindcss" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-sky-500 
            text-blue-300 hover:text-sky-500 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:figma" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-purple-600 
            text-blue-300 hover:text-purple-600 m-2
            duration-300 transform hover:scale-110 transition-all"/>

            <Icon icon="simple-icons:html5" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-rose-400
            text-blue-300 hover:text-rose-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:webpack" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-blue-500 
            text-blue-300 hover:text-blue-500 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:npm" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-rose-400 
            text-blue-300 hover:text-rose-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:visualstudiocode" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-blue-400 
            text-blue-300 hover:text-blue-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            
            <Icon icon="simple-icons:git" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-red-500 
            text-blue-300 hover:text-red-500 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:github" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-gray-800 
            text-blue-300 hover:text-gray-800 m-2
            duration-300 transform hover:scale-110 transition-all"/>
            <Icon icon="simple-icons:vite" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-purple-400 
            text-blue-300 hover:text-purple-400 m-2
            duration-300 transform hover:scale-110 transition-all"/>            
            <Icon icon="simple-icons:pinia" 
            class="w-15 h-15 p-2 rounded-lg border-2 border-yellow-500 
            text-blue-300 hover:text-yellow-500 m-2
            duration-300 transform hover:scale-110 transition-all"/>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { Icon } from '@iconify/vue';

const skills = [
  {
    id: 1,
    title: 'HTML',
    icon: 'simple-icons:html5',
    iconColor: 'text-cyan-400',
    percentage: 95,
    percentageColor: 'text-cyan-400 text-sm',
    gradient: 'bg-linear-to-r from-blue-500 to-cyan-500'
  },
  {
    id: 2,
    title: 'CSS',
    icon: 'simple-icons:css3',
    iconColor: 'text-blue-400',
    percentage: 90,
    percentageColor: 'text-blue-400 text-sm',
    gradient: 'bg-linear-to-r from-cyan-500 to-blue-500'
  },
  {
    id: 3,
    title: 'TailwindCSS',
    icon: 'simple-icons:tailwindcss',
    iconColor: 'text-cyan-400',
    percentage: 75,
    percentageColor: 'text-cyan-400 text-sm',
    gradient: 'bg-linear-to-r from-blue-500 to-cyan-500'
  },
  {
    id: 4,
    title: 'JavaScript',
    icon: 'simple-icons:javascript',
    iconColor: 'text-blue-400',
    percentage: 85,
    percentageColor: 'text-blue-400 text-sm',
    gradient: 'bg-linear-to-r from-cyan-500 to-blue-500'
  },
  {
    id: 5,
    title: 'TypeScript',
    icon: 'simple-icons:typescript',
    iconColor: 'text-cyan-400',
    percentage: 65,
    percentageColor: 'text-cyan-400 text-sm',
    gradient: 'bg-linear-to-r from-blue-500 to-cyan-500'
  },
  {
    id: 6,
    title: 'VueJS',
    icon: 'simple-icons:vuedotjs',
    iconColor: 'text-blue-400',
    percentage: 85,
    percentageColor: 'text-blue-400 text-sm',
    gradient: 'bg-linear-to-r from-cyan-500 to-blue-500'
  },
  {
    id: 7,
    title: 'NuxtJS',
    icon: 'simple-icons:nuxtdotjs',
    iconColor: 'text-cyan-400',
    percentage: 70,
    percentageColor: 'text-cyan-400 text-sm',
    gradient: 'bg-linear-to-r from-blue-500 to-cyan-500'
  },
]
</script>