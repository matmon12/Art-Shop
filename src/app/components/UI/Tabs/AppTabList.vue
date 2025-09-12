<template>
  <div ref="list" :class="rootClasses">
    <button
      v-if="showNavigators && isPrevButtonEnabled"
      ref="prevButton"
      class="tablist__navigator tablist__navigator-prev"
      type="button"
      :aria-label="getAriaLabel('previous')"
      :tabindex="$pcTabs.$props.tabindex"
      @click="onPrevButtonClick"
    >
      <AppIcon aria-hidden="true">
        <component :is="templates.previcon || MaterialSymbolsArrowBackIosNewRounded"></component>
      </AppIcon>
    </button>

    <div ref="content" class="tablist__content" @scroll.prevent="onScroll">
      <div
        ref="tabs"
        class="tablist__tabs"
        role="tablist"
        :aria-orientation="$pcTabs.$props.orientation"
      >
        <slot></slot>
        <span
          ref="inkbar"
          role="presentation"
          class="tablist__active-bar"
          data-pc-name="activebar"
          aria-hidden="true"
        ></span>
      </div>
    </div>

    <button
      v-if="showNavigators && isNextButtonEnabled"
      ref="nextButton"
      class="tablist__navigator tablist__navigator-next"
      type="button"
      :aria-label="getAriaLabel('next')"
      :tabindex="$pcTabs.$props.tabindex"
      @click="onNextButtonClick"
    >
      <AppIcon aria-hidden="true">
        <component :is="templates.nexticon || MaterialSymbolsArrowForwardIosRounded"></component>
      </AppIcon>
    </button>
  </div>
</template>

<script setup lang="ts">
import {
  TabListInjectionKey,
  TabsClasses,
  TabsContext,
  TabsInjectionKey,
  TabsListSlots,
} from './types'
import MaterialSymbolsArrowForwardIosRounded from '~icons/material-symbols/arrow-forward-ios-rounded?width=20px&height=20px'
import MaterialSymbolsArrowBackIosNewRounded from '~icons/material-symbols/arrow-back-ios-new-rounded?width=20px&height=20px'
import {
  getWidth,
  getHeight,
  findSingle,
  getOuterWidth,
  getOuterHeight,
  addUnit,
  getOffset,
} from '@/app/utils'
import { getAriaLabel } from '@/app/constants/aria-labels'

const $pcTabs = inject(TabsInjectionKey) as TabsContext

defineSlots<TabsListSlots>()

const tabs = shallowRef<HTMLElement>()
const list = shallowRef<HTMLElement>()
const content = shallowRef<HTMLElement>()
const prevButton = shallowRef<HTMLElement>()
const nextButton = shallowRef<HTMLElement>()
const inkbar = shallowRef<HTMLElement>()
const isPrevButtonEnabled = ref(false)
const isNextButtonEnabled = ref(true)
const resizeObserver = ref<ResizeObserver>()

const rootClasses = computed<TabsClasses>(() => [
  'tablist',
  {
    'tablist--vertical': $pcTabs.isVertical(),
  },
])

const showNavigators = computed(() => $pcTabs.$props.showNavigators)
const templates = computed(() => $pcTabs.$slots)
const activeValue = computed(() => $pcTabs.activeValue.value)

const updateInkBar = () => {
  if (!inkbar.value) return

  const activeTab = findSingle(content.value!, '[data-pc-name="tab"][data-active="true"]')

  if ($pcTabs.isVertical()) {
    inkbar.value.style.height = addUnit(getOuterHeight(activeTab))
    inkbar.value.style.top = addUnit(
      Number(getOffset(activeTab).top) - Number(getOffset(tabs.value).top),
    )
  } else {
    inkbar.value.style.width = addUnit(getOuterWidth(activeTab))
    inkbar.value.style.left = addUnit(
      Number(getOffset(activeTab).left) - Number(getOffset(tabs.value).left),
    )
  }
}

const onPrevButtonClick = () => {
  if (!content.value) return

  if ($pcTabs.isVertical()) {
    const buttonHeights = getVisibleButtonSizes().height
    const height = getHeight(content.value) - buttonHeights
    const currentScrollTop = content.value.scrollTop
    const scrollStep = height * 0.8
    const targetScrollTop = currentScrollTop - scrollStep
    const scrollTop = Math.max(targetScrollTop, 0)

    content.value.scrollTop = scrollTop
  } else {
    const buttonWidths = getVisibleButtonSizes().width
    const width = getWidth(content.value) - buttonWidths
    const currentScrollLeft = Math.abs(content.value.scrollLeft)
    const scrollStep = width * 0.8
    const targetScrollLeft = currentScrollLeft - scrollStep
    const scrollLeft = Math.max(targetScrollLeft, 0)

    content.value.scrollLeft = scrollLeft
  }
}

const onNextButtonClick = () => {
  if (!content.value) return

  if ($pcTabs.isVertical()) {
    const buttonHeights = getVisibleButtonSizes().height
    const height = getHeight(content.value) - buttonHeights
    const currentScrollTop = content.value.scrollTop
    const scrollStep = height * 0.8
    const targetScrollTop = currentScrollTop + scrollStep
    const maxScrollTop = content.value.scrollHeight - height
    const scrollTop = Math.min(targetScrollTop, maxScrollTop)

    content.value.scrollTop = scrollTop
  } else {
    const buttonWidths = getVisibleButtonSizes().width
    const width = getWidth(content.value) - buttonWidths
    const currentScrollLeft = Math.abs(content.value?.scrollLeft)
    const scrollStep = width * 0.8
    const targetScrollLeft = currentScrollLeft + scrollStep
    const maxScrollLeft = content.value.scrollWidth - width
    const scrollLeft = Math.min(targetScrollLeft, maxScrollLeft)

    content.value.scrollLeft = scrollLeft
  }
}

const getVisibleButtonSizes = (): { width: number; height: number } => {
  let width = 0
  let height = 0

  if (showNavigators.value) {
    width = prevButton.value?.offsetWidth || nextButton.value?.offsetWidth || 0
    height = prevButton.value?.offsetHeight || nextButton.value?.offsetHeight || 0
  }
  return {
    width: width * 2,
    height: height * 2,
  }
}

const updateButtonState = () => {
  if (!content.value) return

  const { scrollTop, scrollWidth, scrollHeight } = content.value
  const scrollLeft = Math.abs(content.value.scrollLeft)
  const [width, height] = [getWidth(content.value), getHeight(content.value)]

  if ($pcTabs.isVertical()) {
    isPrevButtonEnabled.value = scrollTop !== 0
    isNextButtonEnabled.value = Math.ceil(scrollTop) < scrollHeight - height
  } else {
    isPrevButtonEnabled.value = scrollLeft !== 0
    isNextButtonEnabled.value = Math.ceil(scrollLeft) < scrollWidth - width
  }
}

const onScroll = () => {
  if (showNavigators.value) updateButtonState()
}

const bindResizeObserver = () => {
  resizeObserver.value = new ResizeObserver(() => updateButtonState())
  resizeObserver.value.observe(list.value!)
}

const unbindResizeObserver = () => {
  resizeObserver.value?.unobserve(list.value!)
  resizeObserver.value = undefined
}

watch(
  () => showNavigators.value,
  (newValue) => {
    if (newValue) {
      bindResizeObserver()
    } else {
      unbindResizeObserver()
    }
  },
)

watch(
  () => activeValue.value,
  () => {
    updateInkBar()
  },
  {
    flush: 'post',
  },
)

onMounted(() => {
  if (showNavigators.value) {
    updateButtonState()
    bindResizeObserver()
  }
  setTimeout(() => updateInkBar(), 150)
})

onBeforeUnmount(() => {
  unbindResizeObserver()
})

onUpdated(() => {
  if (showNavigators.value) updateButtonState()
})

provide(TabListInjectionKey, {
  tabs: tabs,
})
</script>

<style lang="scss" scoped>
.tablist {
  display: flex;
  position: relative;
  overflow: hidden;
}

.tablist__content {
  flex-grow: 1;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scrollbar-width: none;
  overscroll-behavior: contain auto;
}

.tablist__tabs {
  position: relative;
  display: flex;
  flex-direction: row;
  background-color: var(--tabs-tablist-background);
  width: max-content;
  height: 100%;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    border-style: solid;
    border-width: 0 0 2px 0;
    border-color: var(--tabs-tablist-border-color);
    width: 100%;
  }
}

.tablist--vertical {
  .tablist__content {
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior: auto contain;
  }
  .tablist__tabs {
    flex-direction: column;

    &::after {
      border-width: 0 2px 0 0;
      height: 100%;
      right: 0;
      top: 0;
      left: auto;
    }
  }
  .tablist__active-bar {
    border-width: 0 2px 0 0;
  }
  .tablist__navigator {
    height: 2rem;
    width: 100%;
    svg {
      transform: rotate(90deg);
    }
  }
  .tablist__navigator-next {
    inset-block-end: 0;
  }
  .tablist__navigator-prev {
    inset-block-start: 0;
  }
}

.tablist__active-bar {
  border-style: solid;
  border-width: 0 0 2px 0;
  border-color: var(--tabs-active-bar-background);
  position: absolute;
  z-index: 1;
  display: block;
  inset-block-end: 0;
  inset-inline-end: 0;
  transition: all 0.3s cubic-bezier(0.35, 0, 0.25, 1);
}

.tablist__navigator {
  position: absolute;
  z-index: 2;
  flex-shrink: 0;
  height: 100%;
  width: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--tabs-nav-button-background);
  color: var(--tabs-nav-button-color);
  box-shadow: 0 0 10px 10px var(--tabs-nav-button-shadow-color);
  transition:
    color 0.2s ease,
    box-shadow 0.3s ease;

  &:hover {
    color: var(--tabs-nav-button-hover-color);
  }

  &:focus-visible {
    z-index: 1;
    box-shadow: none;
    outline: 1px solid var(--tabs-nav-button-focus-ring-color);
    outline-offset: -1px;
  }
}

.tablist__navigator-next {
  inset-inline-end: 0;
}

.tablist__navigator-prev {
  inset-inline-start: 0;
}
</style>
