<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './components/ui/table'

  const items = ref<item[]>([])

  interface item {
    id: number
    name: string
  }

  onMounted(async () => {
    const res = await fetch('/api/items')
    const data = await res.json()
    items.value = data
  })
  
  const isDark = ref(false)

function toggleDark() {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark', isDark.value)
}

</script>

<template>
  <h1 class="font-bold">List</h1>
  <Table class="w-120 mx-auto mt-8">
    <TableCaption>A list of items fetched from the server.</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead class="text-center">ID</TableHead>
        <TableHead class="text-center">Name</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      <TableRow v-for="item in items" :key="item.id">
        <TableCell>{{ item.id }}</TableCell>
        <TableCell>{{ item.name }}</TableCell>
      </TableRow>
    </TableBody>
  </Table>
  <button 
      @click="toggleDark"
      class="mt-4 px-4 py-2 rounded bg-gray-200 dark:bg-gray-700">
      Toggle Dark Mode
    </button>
</template>

