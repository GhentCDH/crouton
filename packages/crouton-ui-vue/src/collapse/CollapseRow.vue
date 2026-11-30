<template>
  <li class="list-row">
    <div class="list-col-grow">
      <div v-if="title">
        {{ title }}
      </div>
      <div
        v-if="description || descriptionLink"
        class="text-xs text-gray-600"
      >
        <a
          v-if="descriptionHref"
          :href="descriptionHref"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ description ?? descriptionLink }}
        </a>
        <span v-else>{{ description }}</span>
      </div>
    </div>
    <div
      v-if="label"
      class="text-xs text-gray-500"
    >
      <a
        v-if="labelHref"
        :href="labelHref"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ label }}
      </a>
      <span v-else>{{ label }}</span>
    </div>
    <slot />
  </li>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import { CollapseRowProperties } from './CollapseRow.properties';

const props = defineProps(CollapseRowProperties);

// Links may come from record data: only http(s), mailto and same-origin paths
// become clickable (never `javascript:` / `data:`). Mirrors crouton-core `isSafeUrl`.
// eslint-disable-next-line no-control-regex
const safeHref = (url?: string | null) => (url && /^(https?:|mailto:|\/|#|\?)/i.test(url.replace(/[\u0000-\u0020]/g, '')) ? url : undefined);
const descriptionHref = computed(() => safeHref(props.descriptionLink));
const labelHref = computed(() => safeHref(props.labelLink));
</script>
