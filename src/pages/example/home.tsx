import Layout from '@/componentInfo/Layout'
import NestedLayout from '@/componentInfo/NestedLayout'
import React from 'react'

export default function Home() {
  return (
    <div>Home</div>
  )
}

Home.getLayout = function getLayout(page: React.ReactNode) {
  return (
    <Layout>
      <NestedLayout>{page}</NestedLayout>
    </Layout>
  )
}