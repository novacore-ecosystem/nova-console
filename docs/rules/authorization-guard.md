# Authorization guard

The browser check is a UI signal. The services stay the real boundary.

## Source of the permissions
- The session user comes from `GET /me` (`services/auth/getCurrentUser.ts`). A root account also carries `system:root`.
- Never hand out permissions from a stub or from a default.

## Three layers, use all of them
1. **Menu**: every item in `shared/layout/navigation.tsx` that is not open to everyone has a `permission`. The sidebar filters it.
2. **Page**: every route in `app/(admin)` wraps its page in `RequirePermission`. Dashboard and profile are open to every signed-in user.
3. **Action**: every button or form that changes data checks the permission in its hook (`usePermissionCheck()(Permissions.X.Manage)`) and the component returns nothing or hides the button when it is false.

## Keys
- Keys live in `shared/authorization/permissions.ts` and follow `<service>:<resource>:<action>`.
- `view` for reading, `manage` for every write of that resource. `system:root` is the only exception and means the owner of the platform.

## Adding a feature
- Add the key first, then the menu item, the page guard and the action checks in the same change.
- A check is in the hook (`canCreate`, `canEdit`, `canManage`); the component only reads the flag.
