# TODO - PrepWiseAI

## Step 1 (DONE)
- Add fallback greeting behavior in `backend/src/services/InterviewService.ts` when OpenRouter returns 429.

## Step 2 (DONE)
- Prevent multiple concurrent `/api/interview/start` calls from frontend (React strict mode / rerenders) by adding a start-once guard in `frontend/src/hooks/useInterviewSession.ts`.

## Step 3 (Next)
- (Optional) Improve 429 error message to include retry-after info (if needed) in `backend/src/services/AiService.ts`.

## Step 4 (Verify)
- Restart backend + frontend and verify:
  - Only one interview gets created per start action
  - Start interview succeeds even when OpenRouter free quota is exhausted (fallback greeting shows)

