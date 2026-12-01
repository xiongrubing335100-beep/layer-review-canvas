# Imvia Layer Notice

Product: Imvia Layer

Copyright © 2026 青木

Author: [青木](https://www.xiaohongshu.com/user/profile/5cdb80ac000000001601466b)

Imvia Layer is source-available under the Imvia Layer Personal & Commercial License.
The complete project license is included in this plugin as `LICENSE`. Personal
non-commercial use is free. Commercial use requires prior written paid
authorization from 青木; contact the author through the URL above.

Third-party components, dependencies, models, and assets remain subject to
their own licenses. Current V2 installations do not include or require BRIA
RMBG 2.0 or another external segmentation model. Any model obtained separately
for a historical version remains subject to its original license; this project's
license does not replace or expand those third-party terms.

The installer creates `.node-runtime` as a local copy of the exact Node.js version
already present on this user's machine; no Node executable is bundled in the
plugin template. It downloads that version's complete `LICENSE` from
the official Node repository's versioned GitHub API URL
`https://api.github.com/repos/nodejs/node/contents/LICENSE?ref=vX.Y.Z`, verifies
and records its SHA-256 digest, and stores the license beside the copied
executable. Node.js and its bundled third-party components remain subject to
that accompanying license and third-party notices. Imvia Layer does not claim
ownership of or relicense the copied Node.js runtime.
