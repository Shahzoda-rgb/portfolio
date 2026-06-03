<template>
  <section id="about"
    class="relative py-20 overflow-hidden min-h-screen flex items-center">
    <div
      class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl 
      mx-auto relative z-10">
      <div class="grid lg:grid-cols-2 gap-10 xl:gap-14 items-center">
        <!-- Picture -->
        <div class="lg:h-full flex justify-center lg:justify-start order-2 lg:order-1">
          <div class="relative w-full max-w-md">
            <div class="relative bg-linear-to-br from-gray-800/60 to-blue-900/60 
              rounded-3xl backdrop-blur-sm border border-blue-500/30 shadow-2xl"
              data-aos="zoom-in">
              <div
                class="relative group m-3"
                data-aos="fade-right"
                data-aos-delay="200">
                <div class="rounded-2xl p-2 border shadow-lg bg-linear-to-r 
                from-blue-600 to-cyan-600 border-blue-400/40">
                  <img
                    src="@/assets/img/coding1.png"
                    alt="Sh - professional Photo"
                    class="w-full h-50 object-cover rounded-xl group-hover:105 
                    transition-transform duration-300"/>
                </div>
              </div>
              <div
                class="relative group m-3"
                data-aos="fade-left"
                data-aos-delay="200">
                <div class="rounded-2xl p-2 border shadow-lg bg-linear-to-r 
                from-blue-600 to-cyan-600 border-blue-400/40">
                  <img
                    src="@/assets/img/coding2.png"
                    alt="Sh - professional Photo"
                    class="w-full h-50 object-cover rounded-xl group-hover:105 
                    transition-transform duration-300"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <!-- About -->
        <div class="text-center lg:text-left" data-aos="fade-right">
          <h2
            class="text-white font-bold text-4xl md:text-5xl lg:text-6xl 
            leading-tight">
            About
            <span
              class="text-transparent bg-clip-text bg-linear-to-r 
              from-blue-400 to-cyan-400">
              Me
            </span>
          </h2>
          <p
            class="text-blue-200 font-medium text-lg md:text-xl mt-4"
            data-aos="fade-right"
            dara-aos-delay="100">
            Frontend Developer
          </p>
          <p class="text-gray-300 pt-6 text-center lg:text-left text-lg leading-relaxed"
            data-aos="fade-right"
            dara-aos-delay="200">
            I build responsive and interactive websites using HTML, CSS, JavaScript, 
            Vue.js, Tailwind CSS, and state management tools like Pinia and Vuex. 
            I also work with Vue Router to create smooth, dynamic navigation. 
            I focus on writing clean code, optimizing web pages, and deploying 
            projects efficiently. I enjoy exploring new frontend technologies and 
            finding solutions to complex problems.
          </p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8"
          data-aos="fade-up"
          data-aos-delay="300">
            <div v-for="skill in skills" :key="skill.id" class="flex flex-col">
              <div class="flex flex-col gap-3 mb-3">
                <div class="flex gap-1 items-center justify-center sm:justify-start">
                  <component :is="skill.icon"
                  class="w-6 h-6" :class="skill.iconColor"></component>
                  <h3 class="text-lg font-bold text-white">{{ skill.title }}</h3>
                </div>
              </div>
              <p class="flex gap-1 items-center justify-center sm:justify-start text-blue-100 text-sm">{{ skill.desk }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { 
  CodeBracketSquareIcon,
  PaintBrushIcon,
  CubeIcon
 } from "@heroicons/vue/16/solid";
const skills = [
  {
    id: 1,
    icon: CodeBracketSquareIcon,
    iconColor:'text-blue-400',
    title: 'Frontend',
    desk: 'JavaScript VueJS NuxtJS'
  },
  {
    id: 2,
    icon: PaintBrushIcon,
    iconColor:'text-cyan-400',
    title: 'Design',
    desk: 'CSS TailwindCSS Figma'
  },
  {
    id: 3,
    icon: CubeIcon,
    iconColor:'text-blue-400',
    title: 'Tools',
    desk: 'Git GitBash VSCode'
  },
]
</script>