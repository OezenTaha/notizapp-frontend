import { describe, it, expect, vi, afterEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import NoteForm from '../NoteForm.vue'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('NoteForm', () => {
  it('schickt eine neue Notiz per POST ans Backend', async () => {
    const saved = { id: 7, title: 'Neu', content: 'Text', createdAt: '2026-12-13T10:00:00' }
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(saved) })
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mount(NoteForm)
    await wrapper.find('input').setValue('Neu')
    await wrapper.find('textarea').setValue('Text')
    await wrapper.find('form').trigger('submit')
    await flushPromises()

    expect(fetchMock).toHaveBeenCalledOnce()
    const [url, options] = fetchMock.mock.calls[0]!
    expect(url).toContain('/notes')
    expect(options.method).toBe('POST')
    expect(JSON.parse(options.body)).toEqual({ title: 'Neu', content: 'Text' })
    expect(wrapper.emitted('created')?.[0]).toEqual([saved])
  })

  it('sendet nichts ohne Titel', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    const wrapper = mount(NoteForm)
    await wrapper.find('form').trigger('submit')

    expect(fetchMock).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('Bitte einen Titel eingeben.')
  })
})
