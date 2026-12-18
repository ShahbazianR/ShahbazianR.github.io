# Reza Shahbazian’s academic site

Open index.html directly to preview. The bundled papers and file list work offline. External readings, video playback and publication refresh require internet access.

## Publish on GitHub Pages

1. Back up your existing repository. Use only the contents of academic-site.zip, excluding any private review files. Copy these files into its root, including the hidden .github/workflows/pages.yml file. Keep any existing custom domain configuration. The workflow expects the main branch.
2. In Settings → Pages choose GitHub Actions as the source. Commit to main or run Academic site from the Actions tab. Check that the deployment succeeds. The public site contains only the items copied into public by the workflow.
3. The same workflow runs Mondays at 05:17 UTC. If Crossref fails, it publishes the checked-in snapshot. Check the refresh step for warnings. Run python3 refresh.py locally and commit js/papers.js periodically to update that fallback.

## Maintain the site from the GitHub website

### Share slides and assignments

Open the relevant folder below. Choose Add file → Upload files, upload public PDFs or other course files and commit. The next deployment lists the filename as a download on the course page. Use descriptive names such as 01-Introduction.pdf. Put files directly in the course folder. Every non-hidden file there will be linked. Keep private materials, grades and student data out of this repository. For restricted resources, use a link to a university service that controls access.

| Folder | Course |
| --- | --- |
| materials/abilita-informatica | Abilità informatica (Lab Informatica, Lettere) · 3 CFU |
| materials/informatica | Informatica umanistica (Informatica per il design) · 6–12 CFU |
| materials/localization | Localization for Cognitive Buildings |
| materials/data | Data Analytics and Storage |
| materials/networks | Computer Networks and Web Programming |
| materials/llm | Fundamentals of AI and Large Language Models |
| materials/ai | Artificial Intelligence |
| materials/programming | Computer Basics and Programming |
| materials/mining | Data Mining |

Edit courses.json to change course entries and shared links. Each materials entry is a pair like ["Slides", "https://example.org/slides"]. Set current to false and set year when archiving a class. Each course page is generated from courses.json by resources.py. To preview newly uploaded files locally, run python3 resources.py and reload.

### Announce a role or share a LinkedIn post

Edit news.json. Insert the newest entry first, separated from the next by a comma. Use a public HTTPS link or an empty string. No credentials are needed. The site does not read your LinkedIn account.

    {"date":"May 2025","title":"Joined the University of Palermo","link":""}

### Add project videos

In YouTube Studio upload a recording you have permission to publish, enable embedding and copy the video ID after watch?v= or youtu.be/. An unlisted video linked here will be accessible to visitors. In js/content.js edit the projects list. Set video to the 11-character ID. Add optional link and source fields for an external site. Duplicate an entry for another video. New category values create filters automatically. The player loads on click. Test playback on the published HTTPS site.

### Manage publications

Edit selected.json to pin publications and retain your own code links and BibTeX. Selected includes these papers plus the three most cited Crossref records, with duplicates removed. Latest sorts by publication year. Most cited uses Crossref reference counts. Coverage is limited to journal articles with your ORCID in Crossref metadata. Counts can differ from Google Scholar. Manual records take precedence. Check years and titles before publishing. Run python3 refresh.py to regenerate js/papers.js locally. The script checks for incomplete responses and will need pagination above 100 records.

## Research software

The With code filter shows publications with linked implementations. To associate an additional indexed DOI with a repository under ShahbazianR, add its lowercase DOI and exact repository name in repositories.json, then refresh publications.

## Student films

The deployment uses CV-public.pdf. Keep the original CV files and student review exports outside the public repository.

For each film, verify English subtitles, permission for public YouTube and website use, credits and identifiable people, plus rights to all included media. Keep permission records private. Use only cleared films in public playlists. Copy the bilingual notice from films.html into the YouTube description. If permissions are disputed, make the upload private and remove its public links during review. Remove the upload if permissions cannot be confirmed.

Open films.html directly from disk to preview six illustrated categories while all collections are disabled. The hosted homepage hides the gallery until a collection is enabled. In js/content.js, verify the full playlist ID against the list parameter of its public YouTube URL and set visible to true for that collection. Test the public link while signed out. The hosted player loads only on click and follows changes to the playlist on YouTube. When viewing files directly from disk, use the YouTube links for playback. Set visible back to false to hide a collection. This does not change YouTube privacy. Keep private IDs and raw Drive links out of the repository.
