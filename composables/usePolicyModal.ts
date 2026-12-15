export type PolicySource = 'privacy' | 'cookie'

// Shared state of the Privacy / Cookie policy modal (a single instance lives in the layout).
export const usePolicyModal = () => {
    const isOpen = useState('policy-modal-open', () => false)
    const source = useState<PolicySource>('policy-modal-source', () => 'privacy')

    const open = (next: PolicySource) => {
        source.value = next
        isOpen.value = true
    }
    const close = () => {
        isOpen.value = false
    }

    return { isOpen, source, open, close }
}
