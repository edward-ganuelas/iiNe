import { mount } from '@vue/test-utils'
import { afterEach, expect, test, vi } from 'vitest'
import { nextTick } from 'vue'
import IiDialog from '@/components/IiDialog.vue'

afterEach(() => {
    vi.restoreAllMocks()
    delete HTMLDialogElement.prototype.showModal
    delete HTMLDialogElement.prototype.close
    document.body.innerHTML = ''
})

test('opens a named modal and requests closure on Escape', async () => {
    const showModal = vi.fn(function () { this.open = true })
    const close = vi.fn(function () { this.open = false })
    HTMLDialogElement.prototype.showModal = showModal
    HTMLDialogElement.prototype.close = close
    const opener = document.createElement('button')
    document.body.append(opener)
    opener.focus()
    const wrapper = mount(IiDialog, {
        attachTo: document.body,
        props: { label: 'Confirmation', modelValue: false },
        slots: { default: '<button>Confirm</button>' }
    })
    await wrapper.setProps({ modelValue: true })
    const element = document.querySelector('dialog')
    expect(showModal).toHaveBeenCalledOnce()
    expect(element.getAttribute('aria-label')).toBe('Confirmation')
    expect(element.getAttribute('aria-modal')).toBe('true')
    element.dispatchEvent(new Event('cancel', { cancelable: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([false])
    await wrapper.setProps({ modelValue: false })
    expect(close).toHaveBeenCalledOnce()
    expect(document.activeElement).toBe(opener)
    wrapper.unmount()
})

test('wraps keyboard focus at the dialog boundaries', async () => {
    HTMLDialogElement.prototype.showModal = function () { this.open = true }
    HTMLDialogElement.prototype.close = function () { this.open = false }
    vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue([{}])
    const wrapper = mount(IiDialog, {
        attachTo: document.body,
        props: { label: 'Confirmation', modelValue: true },
        slots: { default: '<button>First</button><button>Last</button>' }
    })
    const [first, last] = document.querySelectorAll('dialog button')
    last.focus()
    last.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(first)
    first.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }))
    expect(document.activeElement).toBe(last)
    last.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual([false])
    wrapper.unmount()
})
