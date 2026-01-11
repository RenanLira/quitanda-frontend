<script setup lang="ts">
import { computed, ref } from 'vue'
import { Button } from './components/ui/button';
import { CheckIcon, ChevronsDownIcon, MapPinIcon, HandbagIcon, UserSearchIcon, MapIcon } from 'lucide-vue-next';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from './components/ui/command';
import { cn } from '@/lib/utils'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from './components/ui/select';
import { Input } from './components/ui/input';

const frameworks = [
  {
    value: 'next.js',
    label: 'Next.js',
  },
  {
    value: 'sveltekit',
    label: 'SvelteKit',
  },
  {
    value: 'nuxt.js',
    label: 'Nuxt.js',
  },
  {
    value: 'remix',
    label: 'Remix',
  },
  {
    value: 'astro',
    label: 'Astro',
  },
]

const open = ref(false);
const value = ref('')

const selectedFramework = computed(() =>
  frameworks.find(framework => framework.value === value.value),
)
function selectFramework(selectedValue: string) {
  value.value = selectedValue === value.value ? '' : selectedValue
  open.value = false
}

const colorMode = useColorMode()

colorMode.preference = 'light'

</script>

<template>
  <div class="min-h-screen flex flex-col gap-14">
    <header class="flex items-center justify-between p-4 border-b">
      <img src="~/assets/images/logo.svg" alt="" class="w-40">
      <div class="flex gap-12">
        <nav class="flex gap-4">
          <Button variant="ghost" class="font-bold">
            <MapIcon />
            Mapa
          </Button>
          <Button variant="ghost" class="font-bold">
            <UserSearchIcon />
            Quem somos
          </Button>
          <Button variant="ghost" class="font-bold">
            <HandbagIcon />
            Minha sacola
          </Button>
        </nav>
        <Popover v-model:open="open">
          <PopoverTrigger as-child>
            <Button variant="default" role="combobox" :aria-expanded="open" class=" justify-between">
              <MapPinIcon />
              {{ selectedFramework ? selectedFramework.label : 'Localidade' }}
              <ChevronsDownIcon />
            </Button>
          </PopoverTrigger>
          <PopoverContent class="w-50 p-0">
            <Command>
              <CommandInput placeholder="Buscar localidade..." class="h-9" />
              <CommandList>
                <CommandEmpty>No framework found.</CommandEmpty>
                <CommandGroup heading="Teresina">
                  <CommandItem v-for="framework in frameworks" :key="framework.value" :value="framework.value" @select="(ev) => {
                    selectFramework(ev.detail.value as string)
                  }">
                    {{ framework.label }}
                    <CheckIcon :class="cn(
                      'ml-auto',
                      value === framework.value ? 'opacity-100' : 'opacity-0',
                    )" />
                  </CommandItem>
                </CommandGroup>
              </CommandList>
            </Command>

          </PopoverContent>
        </Popover>
      </div>
    </header>
    <main class="flex flex-col gap-11 w-full">
      <div class="flex gap-4 w-5xl mx-auto h-14">
        <Select class="">
          <SelectTrigger class=" flex-1 min-h-full">
            <SelectValue placeholder="Tipo" class="flex mx-auto font-bold text-lg" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Categoria</SelectLabel>
              <SelectItem value="frutas">Frutas</SelectItem>
              <SelectItem value="verduras">Verduras</SelectItem>
              <SelectItem value="legumes">Legumes</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
        <Input placeholder="Buscar produto..." class="flex-4 min-h-full" />
      </div>

      <article class="flex flex-col gap-8 items-center">
        <h2 class="text-2xl font-bold">
          Em Destaque
        </h2>
        <div>

        </div>

      </article>
    </main>

    <NuxtRouteAnnouncer />
  </div>
</template>
