import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState, type ReactElement } from 'react'
import { Pagination } from '../../src/primitives/pagination'
import { Specimen, Specimens } from '../specimen'

const meta: Meta = { title: 'Navigation/Pagination' }
export default meta

function PaginationSection(): ReactElement {
  const [page, setPage] = useState(5)
  const [few, setFew] = useState(1)
  return (
    <Specimens>
      <Specimen label={`many pages (page ${page} of 20)`}>
        <Pagination page={page} pageCount={20} onPageChange={setPage} />
      </Specimen>
      <Specimen label="few pages, first page">
        <Pagination
          aria-label="Pagination, few pages"
          page={few}
          pageCount={3}
          onPageChange={setFew}
        />
      </Specimen>
      <Specimen label="RTL">
        <div dir="rtl">
          <Pagination
            aria-label="Pagination, right to left"
            page={2}
            pageCount={4}
            onPageChange={() => {}}
          />
        </div>
      </Specimen>
    </Specimens>
  )
}

export const Overview: StoryObj = { render: () => <PaginationSection /> }
