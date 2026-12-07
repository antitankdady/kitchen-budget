<template>
  <div class="home">
    <div class="filters">
      <div class="date-range">
        <input type="date" v-model="startDate">
        <span>~</span>
        <input type="date" v-model="endDate">
      </div>
      <button class="period-toggle" title="期間の区切り方を切り替え" @click="store.togglePeriodMode()">
        {{ periodLabel }}
      </button>
      <select v-model="selectedCategory" class="category-select">
        <option value="all">全カテゴリ</option>
        <option v-for="(label, key) in CATEGORIES" :key="key" :value="key">{{ label }}</option>
      </select>
      <button class="add-btn" title="新規登録" @click="goToAdd">+</button>
      <button class="settings-btn" title="設定" aria-label="設定" @click="router.push('/settings')">⚙</button>
    </div>

    <div class="expense-list">
      <ExpenseItem
        v-for="expense in filteredExpenses"
        :key="expense.id"
        :expense="expense"
        @edit="editExpense"
        @delete="deleteExpense"
      />
      <div v-if="filteredExpenses.length === 0" class="no-data">
        データがありません
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { useExpenseStore } from '../stores/expenseStore';
import ExpenseItem from '../components/ExpenseItem.vue';
import { CATEGORIES } from '../constants';
import { getPeriodLabel } from '../composables/usePeriod';

const router = useRouter();
const store = useExpenseStore();

// 未設定なら、保存されている期間モードで今日を含む期間を選択
if (!store.filterState.startDate) {
  store.resetPeriod();
}

const periodLabel = computed(() => getPeriodLabel(store.periodMode, store.creditStartDay));

const filteredExpenses = computed(() => store.filteredExpenses);

const startDate = computed({
  get: () => store.filterState.startDate,
  set: (val) => store.setFilter(val, store.filterState.endDate, store.filterState.category)
});

const endDate = computed({
  get: () => store.filterState.endDate,
  set: (val) => store.setFilter(store.filterState.startDate, val, store.filterState.category)
});

const selectedCategory = computed({
  get: () => store.filterState.category,
  set: (val) => store.setFilter(store.filterState.startDate, store.filterState.endDate, val)
});

const goToAdd = () => {
  router.push('/add');
};

const editExpense = (id: string) => {
  router.push(`/edit/${id}`);
};

const deleteExpense = (id: string) => {
  if (confirm('削除しますか？')) {
    store.deleteExpense(id);
  }
};
</script>


