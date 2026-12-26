import { describe, expect, it } from 'vitest'
import { aiSetupSubtitle } from '@/components/ai/aiSetupSubtitle'

describe('aiSetupSubtitle', () => {
  it('never mentions SupportFlowAI AI on a self-hosted install', () => {
    expect(aiSetupSubtitle(false, false)).not.toContain('SupportFlowAI AI')
    expect(aiSetupSubtitle(false, true)).not.toContain('SupportFlowAI AI')
  })

  it('says hosted agents run on SupportFlowAI AI by default', () => {
    expect(aiSetupSubtitle(true, false)).toContain('already run on SupportFlowAI AI')
  })

  it('does not claim SupportFlowAI AI once a hosted org saved its own model', () => {
    expect(aiSetupSubtitle(true, true)).not.toContain('already run')
  })
})
