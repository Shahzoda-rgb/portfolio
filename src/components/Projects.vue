<template>
  <section class="relative py-20 overflow-hidden" id="projects">
    <div
      class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative z-10"
    >
      <!-- Title -->
      <div class="text-center" data-aos="fade-up">
        <h2
          class="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight"
        >
          My
          <span
            class="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-400"
          >
            Projects
          </span>
        </h2>
        <p
          class="text-gray-300 pt-6 text-center text-lg leading-relaxed"
          data-aos="fade-up"
          dara-aos-delay="200"
        >
          A collaction of my recent work and creative solutions
        </p>
      </div>
      <!-- Projects -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          class="group relative bg-linear-to-br from-blue-800 to-blue-950 rounded-3xl overflow-hidden border backdrop-blur-sm hover: border-blue-400/40 transition-all duration-500 hover:transform hover:-translate-y-2"
          :class="project.borderColor"
          data-aos="fade-up"
          :data-aos-delay="(index + 1) * 100"
        >
          <!-- Project Image -->
          <div class="relative overflow-hidden">
            <img
              :src="project.image"
              :alt="project.title"
              class="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div
              class="absolute inset-0 bg-linear-to-t from-gray-900 via-transparent to-transparent"
            ></div>
            <div class="absolute top-4 right-4">
              <span
                class="px-3 py-1 text-white text-xs rounded-full font-semibold"
                :class="project.borderColor"
              >
                {{ project.category }}
              </span>
            </div>
          </div>
          <!-- Project content -->
          <div class="p-6">
            <h3
              class="text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300"
            >
              {{ project.title }}
            </h3>
            <p class="text-blue-100 text-sm leading-relaxed mb-4">
              {{ project.desc }}
            </p>
            <!-- Technologies -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-2 py-1 border rounded text-xs"
                :class="tech.class"
              >
                {{ tech.name }}
              </span>
            </div>
            <!-- Project Link -->
            <div class="flex justify-center items-center w-full">
              <a
                :href="project.link"
                class="px-4 md:px-6 py-1.5 rounded-xl relative group w-full sm:w-[70%] flex justify-center overflow-hidden bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
              >
                <span
                  class="relative flex items-center justify-center text-white font-semibold text-sm"
                >
                  View Project
                  <ArrowRightIcon
                    class="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { EyeIcon, ArrowRightIcon } from "@heroicons/vue/16/solid";
import { ref } from "vue";
import totembo from "@/assets/img/totembo.png"
import zoommarket from "@/assets/img/zoommarket.png"
import weather from "@/assets/img/weather.png"
import todolist from "@/assets/img/todolist.png"
import githubfinder from "@/assets/img/githubfinder.png"
import vuechat from "@/assets/img/vuechat.png"

const projects = ref([
  {
    id: 1,
    title: "Totembo – Online Watch Store Website",
    desc: "Totembo is an e-commerce website for selling watches, built with JavaScript. The site is fully responsive, user-friendly navigation.",
    image: totembo,
    category: "Market",
    borderColor: "bg-blue-500",
    link: "https://shahzoda-rgb.github.io/totembo/",
    technologies: [
      { name: "JavaScript", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "HTML", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "CSS", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" }
    ],
  },
  {
    id: 2,
    title: "Zoommarket – Product Store Website",
    desc: "Zoommarket is an e-commerce website for selling products. The site is fully responsive, user-friendly navigation.",
    image: zoommarket,
    category: "Store",
    borderColor: "bg-blue-500",
    link: "https://zoommarket.vercel.app/",
    technologies: [
      { name: "VueJS", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Vite", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Pinia", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Router", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Rest Api", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
    ],
  },
  {
    id: 3,
    title: "Weather App – Real-Time Forecast Website",
    desc: "A responsive weather web application that provides real-time weather data, forecasts,and location-based information using modern frontend technologies.",
    image: weather,
    category: "Weather",
    borderColor: "bg-blue-500",
    link: "https://vue-weather-steel.vercel.app",
    technologies: [
      { name: "VueJs", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Vuex", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Rest Api", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" }
    ],
  },
  {
    id: 4,
    title: "To Do List - Daily Task Managing Website",
    desc: "A task management web application that allows users to add, edit, delete, and manage daily tasks with a clean and responsive interface.",
    image: todolist,
    category: "ToDoList",
    borderColor: "bg-blue-500",
    link: "https://todolist-plum-psi.vercel.app",
    technologies: [
      { name: "VueJs", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
    ],
  },
  {
    id: 5,
    title: "GitHub Finder – User Search Website",
    desc: "A web application that allows users to search GitHub profiles and view account details, repositories, and activity using GitHub API integration.",
    image: githubfinder,
    category: "Finder",
    borderColor: "bg-blue-500",
    link: "https://github-finder-ten-beige.vercel.app",
    technologies: [
      { name: "VueJs", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" },
      { name: "Rest Api", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" }
    ],
  },
  {
    id: 6,
    title: "Vue Chat – Real-Time Messaging Website",
    desc: "A web application that allows two users to exchange messages and share images instantly. Built with Vue.js and modern frontend technologies.",
    image: vuechat,
    category: "Chat",
    borderColor: "bg-blue-500",
    link: "https://vue-chat-kwvm.vercel.app",
    technologies: [
      { name: "VueJs", class: "bg-blue-500/20 border-blue-400/30 text-blue-200" }
    ],
  },
]);
</script>