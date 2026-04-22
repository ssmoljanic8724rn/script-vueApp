<template>
  <section class="home">
    <div class="hero">
      <h1 class = "title">Temu from Temu</h1>
      <p class = "text"> Welcome to our page!  
          Here you can find a wide variety of products at affordable prices.  
          Browse the collection, create your account, and start shopping today.  
          Discover daily deals, explore trending categories, and enjoy fast delivery straight to your door.  
          Whether you're looking for gadgets, home essentials, fashion, or accessories — we've got something for everyone!
      </p>
      <div class = "img-wrap"> <img src = "/images/medieval-8448273_1280.jpg"></img></div>
      
    </div>
  </section>
</template>

<script setup lang="ts">
</script>

<style scoped>
.home {
  width: 100%;
  min-height: 100vh;
  padding-top: 70px; 
  background-color: #c7c7c7;     
  display: flex;
  align-items: flex-start;         
  justify-content: center;
  padding-top: 4rem;
  box-sizing: border-box;
}



.hero {
  text-align: center;
  color: #000000;
}

.title{
  font-size:100px;
  font-weight: 880;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-align: center;
  margin: 16px 0 24px;
  border-radius: 12px;
  padding: 8px 14px;
 
}
.text{
  font-size: 24px;
  line-height: 1.6;
  color: #000000;
  margin: 0 auto 16px;
}

.img-wrap { 
  display: flex;              
  justify-content: center;
  align-items: center;
  min-height: 200px;
  padding: 14px;
}

img{
  display: block;
  max-width: 320px;         
  height: auto;             
  border-radius: 16px;      
}

.cta {
  margin-top: 1.5rem;
  background-color: #000000;
  border: none;
  border-radius: 6px;
  color: rgb(255, 255, 255);
  font-weight: 600;
  padding: 1rem 2rem;
  cursor: pointer;
}
</style>
