<template>
  <a
    v-if="isSafeUrl(href)"
    :href="href"
    target="_blank"
    rel="noopener noreferrer"
  >
    {{ displayValue }}
  </a>
  <span v-else>{{ displayValue }}</span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import { isSafeUrl } from '@ghentcdh/crouton-core';

import { DisplayValueProperties } from './displayValue.properties';

const props = defineProps(DisplayValueProperties);
// Record data is user-controlled: never render a `javascript:` / `data:` value as a link.
const href = computed(() => String(props.displayValue));
</script>
