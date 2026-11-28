'use client'
import { Header } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  const data = useRowLabel<NonNullable<Header['navItems']>[number]>()
  const item = data?.data
  const n = data.rowNumber !== undefined ? data.rowNumber + 1 : ''

  if (item?.type === 'megaMenu') {
    return <div>{`Nav item ${n}: ${item.label ?? 'Mega Menu'}`}</div>
  }

  return <div>{item?.link?.label ? `Nav item ${n}: ${item.link.label}` : 'Row'}</div>
}
