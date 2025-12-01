import { getUserAccounts } from '@/actions/dashboard';
import { defaultCategories } from '@/data/categories';
import React from 'react';
import { AddTransactionForm } from '../_compoents/transaction-form';
import { getTransaction } from '@/actions/transaction';

const AddTransactionPage = async ({ searchParams }) => {
  // ✅ Await the searchParams in Next.js 15
  const resolvedSearchParams = await searchParams;
  const editId = resolvedSearchParams?.edit;

  // ✅ Load accounts
  const accounts = await getUserAccounts();

  // ✅ Load transaction if edit mode
  let initialData = null;
  if (editId) {
    initialData = await getTransaction(editId);
  }

  return (
    <div className='max-w-3xl mx-auto px-5'>
      <h1 className='text-5xl mb-8 text-gray-600'>
        {editId ? 'Edit' : 'Add'} Transaction
      </h1>

      <AddTransactionForm
        accounts={accounts}
        categories={defaultCategories}
        editMode={!!editId}
        initialData={initialData}
      />
    </div>
  );
};

export default AddTransactionPage;
