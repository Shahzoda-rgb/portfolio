<template>
  <div v-if="loading">
    <Loading/>
  </div>
  <div v-else class="min-h-screen bg-linear-to-br from-gray-900
  via-blue-900 to-gray-900">
    <Navbar/>
    <Hero/>
    <About/>
    <Skills/>
    <Projects/>
    <Contact/>
    <Footer/>
    <BackToTop/>
  </div>
  <router-view />
</template>
<script setup>
import AOS from 'aos';
import 'aos/dist/aos.css';
import {ref, nextTick, onMounted } from "vue";
import Navbar from "@/components/Navbar.vue";
import Hero from "@/components/Hero.vue";
import About from "@/components/About.vue";
import Skills from "@/components/Skills.vue";
import Projects from "@/components/Projects.vue";
import Contact from "@/components/Contact.vue";
import Footer from "@/components/Footer.vue";
import BackToTop from './components/BackToTop.vue';
import Loading from './components/Loading.vue';

const loading = ref(true);

onMounted(async () => {
  await nextTick();

  AOS.init({
    duration: 800,

    once: false,
    offset:100,
    easing: 'ease-in-out'
  });
  setTimeout(() => {
    loading.value = false;
  }, 800);
  return { loading };
})
</script>