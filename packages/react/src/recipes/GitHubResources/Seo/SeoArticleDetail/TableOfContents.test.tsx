import React, {createRef} from 'react'
import {fireEvent, render} from '@testing-library/react'
import '@testing-library/jest-dom'

import {TableOfContents} from './TableOfContents'

describe('TableOfContents', () => {
  it('follows the last linked heading that has crossed the scroll margin, including after scrolling back up', () => {
    const articleRef = createRef<HTMLDivElement>()
    const items = [
      {id: 'overview', label: 'Overview'},
      {id: 'framework', label: 'Framework'},
      {id: 'further-reading', label: 'Further reading'},
    ]
    const {getByRole} = render(
      <>
        <TableOfContents
          heading="In this article"
          items={items}
          articleRef={articleRef}
          isOpen
          isBarVisible
          onOpenChange={jest.fn()}
        />
        <div ref={articleRef}>
          {items.map(({id, label}) => (
            <h2 key={id} id={id} style={{scrollMarginTop: 80}}>
              {label}
            </h2>
          ))}
        </div>
      </>,
    )
    let scrollTop = 0
    for (const [index, {label}] of items.entries()) {
      jest
        .spyOn(getByRole('heading', {name: label}), 'getBoundingClientRect')
        .mockImplementation(() => new DOMRect(0, 300 + index * 500 - scrollTop, 350, 40))
    }
    const expectCurrentAt = (offset: number, name: string) => {
      scrollTop = offset
      fireEvent.scroll(window)
      expect(getByRole('link', {current: 'location'})).toHaveAccessibleName(name)
    }
    expectCurrentAt(0, 'Overview')
    fireEvent.click(getByRole('link', {name: 'Further reading'}))
    expectCurrentAt(1220, 'Further reading')
    expectCurrentAt(900, 'Framework')
    expectCurrentAt(715, 'Overview')
    expectCurrentAt(720, 'Framework')
  })

  it('closes when focus moves outside the navigation, but not when it moves within it or to nothing', () => {
    const onOpenChange = jest.fn()
    const {getByRole} = render(
      <>
        <TableOfContents
          heading="In this article"
          items={[
            {id: 'overview', label: 'Overview'},
            {id: 'framework', label: 'Framework'},
          ]}
          articleRef={createRef<HTMLDivElement>()}
          isOpen
          isBarVisible
          onOpenChange={onOpenChange}
        />
        <a href="#article-link">Article link</a>
      </>,
    )
    const lastLink = getByRole('link', {name: 'Framework'})
    const articleLink = getByRole('link', {name: 'Article link'})

    getByRole('link', {name: 'Overview'}).focus()
    lastLink.focus()
    fireEvent.focusOut(lastLink, {relatedTarget: null})
    expect(onOpenChange).not.toHaveBeenCalled()

    articleLink.focus()
    expect(onOpenChange).toHaveBeenCalledWith(false)
    expect(articleLink).toHaveFocus()
  })
})
