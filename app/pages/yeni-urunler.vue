<script setup lang="ts">
import { products } from '../data/products'
</script>

<template>
  <section class="yeni-urunler-sayfasi">
    <h1>YENİ ÜRÜNLER</h1>
    <p>
      Yenilikleri ilk deneyimleyenlerden biri olmak ister misiniz? İlgilendiğiniz
      yeni ürünlerin detaylarını inceleyin, yorumları okuyun, favorilerinizi
      sepete eklemeyi unutmayın!
    </p>

    <div class="product-grid">
      <article
        v-for="product in products"
        :key="product.id"
        class="product-card"
      >
        <img
          :src="product.imageUrl"
          :alt="product.name || `Ürün ${product.code}`"
          loading="lazy"
        />
        <h3>{{ product.name || `Ürün #${product.code}` }}</h3>
        <p v-if="product.volume">{{ product.volume }}</p>
        <p v-if="product.price !== null">
          {{
            product.price.toLocaleString('tr-TR', {
              minimumFractionDigits: 2,
            })
          }}
          TL
        </p>
      </article>
    </div>
  </section>
</template>