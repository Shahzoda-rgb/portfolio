<template>
  <section
    class="relative w-full overflow-hidden min-h-screen flex items-center"
  >
    <div
      class="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-5xl lg:max-w-7xl mx-auto relative z-10"
    >
      <div class="grid lg:grid-cols-2 gap-10 xl:gap-14 items-center">
        <!-- Image -->
        <div class="lg:h-full mt-15 flex justify-center lg:justify-end">
          <div class="relative w-full flex justify-center">
            <div
              class="w-[350px] h-[350px] rounded-full overflow-hidden bg-gradient-to-r
              from-blue-600 to-cyan-600 shadow-2xl border border-blue-500/30
              flex justify-center items-center"
              data-aos="zoom-in"
              data-aos-delay="500"
            >
              <img
                src="@/assets/img/picforportfolio.png"
                alt="Shahzoda's picture"
                loading="lazy"
                class="w-full object-contain"
              />
            </div>
          </div>
        </div>
        <!-- Title -->
        <div class="flex flex-col md:mt-0 mt-10 justify-center">
          <div class="text-white lg:text-left" data-aos="fade-left">
            <h1
              class="text-white font-bold text-4xl md:text-5xl lg:text-6xl leading-tight"
            >
              Hi, I'm
              <span
                class="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-400"
              >
                Shahzoda
              </span>
            </h1>
            <p
              class="text-blue-200 font-medium text-lg md:text-xl mt-4"
              data-aos="fade-left"
              data-aos-delay="100"
            >
              Frontend Developer
            </p>
          </div>
          <p
            class="text-gray-300 pt-6 text-center lg:text-left mx-auto max-w-xl text-lg leading-relaxed"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            I craft digital solutions that combine cutting-edge technology with beautiful design.
            Let's turn your ideas into reality.
          </p>
          <div
            class="flex items-center gap-4 pt-8 flex-col sm:flex-row sm:w-max sm:mx-auto lg:mx-0"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <a href="#contact"
              class="px-8 md:px-10 py-4 rounded-xl relative group w-full sm:w-max flex justify-center overflow-hidden bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 transition-all duration-300"
            >
              <span
                class="relative flex items-center justify-center text-white font-semibold text-lg"
              >
                Contact Me
                <ArrowRightIcon
                  class="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                />
              </span>
            </a>
            <a href="/cv.pdf" target="_blank"
              class="border-2 border-blue-400 px-8 md:px-10 py-4 rounded-xl relative group w-full sm:w-max flex justify-center hover:bg-blue-400/10 transition-all duration-300"
            >
              <div class="flex items-center justify-center relative">
                <ArrowDownTrayIcon
                  class="w-5 h-5 text-blue-400 group-hover:translate-y-1 transition-transform"
                />
                <span class="pl-3 text-blue-400 font-semibold text-lg">
                  Download CV
                </span>
              </div>
            </a>
          </div>
          <div
            class="flex items-center justify-center lg:justify-start gap-8 pt-12"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-400">15+</div>
              <div class="text-blue-200 text-sm">Projects</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-400">2+</div>
              <div class="text-blue-200 text-sm">Years</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-400">10+</div>
              <div class="text-blue-200 text-sm">Technologies</div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-blue-400">5+</div>
              <div class="text-blue-200 text-sm">Clients</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ArrowRightIcon, ArrowDownTrayIcon } from "@heroicons/vue/16/solid";
</script>