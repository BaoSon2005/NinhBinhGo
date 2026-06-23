import { mmkvService } from '../storage/mmkvService';

const DRAFT_KEY = 'latest-itinerary-draft';

export const itineraryDraftService = {
  save(draft) {
    if (!draft.interests.length) {
      throw new Error('Hãy chọn ít nhất một sở thích.');
    }
    const savedDraft = { ...draft, id: `draft-${Date.now()}`, updatedAt: new Date().toISOString() };
    mmkvService.setJSON(DRAFT_KEY, savedDraft);
    return savedDraft;
  },
  getLatest() {
    return mmkvService.getJSON(DRAFT_KEY, null);
  },
};
