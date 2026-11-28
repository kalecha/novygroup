import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { WhatWeDoBlock } from '@/blocks/WhatWeDo/Component'
import { ClientWorkBlock } from '@/blocks/ClientWork/Component'
import { WeAreNovysideBlock } from '@/blocks/WeAreNovyside/Component'
import { FAQBlock } from '@/blocks/FAQ/Component'
import { HomeCTABlock } from '@/blocks/HomeCTA/Component'

const blockComponents = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  whatWeDo: WhatWeDoBlock,
  clientWork: ClientWorkBlock,
  weAreNovyside: WeAreNovysideBlock,
  faq: FAQBlock,
  homeCTA: HomeCTABlock,
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]

            if (Block) {
              const ComponentToRender = Block as React.ComponentType<any>
              return (
                <div key={index}>
                  <ComponentToRender {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
