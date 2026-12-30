<?php
// Load portfolio data from JSON
$jsonPath = __DIR__ . '/data/portfolio.json';
$portfolioData = [];
if (file_exists($jsonPath)) {
    $portfolioData = json_decode(file_get_contents($jsonPath), true) ?: [];
}

$about = $portfolioData['about'] ?? [];
$experience = $portfolioData['experience'] ?? [];
$skills = $portfolioData['skills'] ?? [];
$research = $portfolioData['research'] ?? [];
$education = $portfolioData['education'] ?? [];
$certifications = $portfolioData['certifications'] ?? [];
$achievements = $portfolioData['achievements'] ?? [];
$roles = $portfolioData['roles'] ?? [];
$memberships = $portfolioData['memberships'] ?? [];
$contact = $portfolioData['contact'] ?? [];

// WhatsApp URL generator
$rawPhone = $contact['phone'] ?? '+918978970366';
$digitsOnly = preg_replace('/[^0-9]/', '', $rawPhone);
if (strlen($digitsOnly) === 10) {
    $digitsOnly = '91' . $digitsOnly;
}
$whatsappUrl = "https://wa.me/" . ($digitsOnly ?: '918978970366');

// Build certificates map by key
$certsMap = [];
foreach ($certifications as $c) {
    $key = $c['key'] ?? ('cert_' . ($c['id'] ?? rand()));
    $certsMap[$key] = $c;
}

$fullName = $about['name'] ?? 'Vella Manikanta';
$nameParts = explode(' ', $fullName, 2);
$firstName = $nameParts[0] ?? 'Vella';
$lastName = $nameParts[1] ?? 'Manikanta';

$marqueeItems = array_values(array_unique(array_merge(
    $skills['tools_technologies'] ?? ['Python', 'Java', 'C/C++', 'TensorFlow', 'OpenCV', 'Power BI'],
    $skills['web_languages'] ?? ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Node JS', 'SQL / BigData'],
    ['Machine Learning', 'Deep Learning', 'Data Engineering', 'Blockchain Security']
)));

$acadId = $about['academic_identity'] ?? [
    'employee_id' => '2307030947',
    'orcid_id' => '0009-0002-0744-6315',
    'scopus_id' => '57217184378',
    'researcher_id' => 'QLV-3474-2026',
    'google_scholar_id' => 'JW8H408AAAAJ',
    'vidwan_id' => '521179'
];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo htmlspecialchars($fullName); ?> | Assistant Professor &amp; Data Engineering Researcher</title>
    <meta name="description" content="Academic Portfolio of <?php echo htmlspecialchars($fullName); ?>, <?php echo htmlspecialchars($about['title'] ?? 'Assistant Professor'); ?> in <?php echo htmlspecialchars($about['department'] ?? 'Department of Data Engineering'); ?> at <?php echo htmlspecialchars($about['college'] ?? 'MVGR College of Engineering'); ?>.">
    <meta name="theme-color" content="#0a0506">

    <!-- Font Awesome 6 Icons -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

    <!-- Theme Stylesheet -->
    <link rel="stylesheet" href="styles.css?v=4">

    <!-- Inject dynamic JS data for Modals -->
    <script>
        window.publicationsData = <?php echo json_encode($research, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;
        window.certificatesData = <?php echo json_encode($certsMap, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE); ?>;
    </script>
</head>
<body>

    <div id="intro" aria-hidden="true">
        <div class="intro-badge">VM</div>
    </div>

    <svg id="lenses" aria-hidden="true"></svg>
    <canvas id="crew" aria-hidden="true"></canvas>
    <i id="progress" aria-hidden="true"></i>
    <i id="progress2" aria-hidden="true"></i>

    <!-- Floating Liquid-Glass Pill Navigation -->
    <nav class="pill-nav" aria-label="Main" data-build="Menu">
        <a href="#home" class="nav-logo" title="<?php echo htmlspecialchars($fullName); ?>">VM</a>
        <div class="nav-items" id="nav-items">
            <a href="#home" class="nav-link on">Home</a>
            <a href="#about" class="nav-link">About</a>
            <a href="#achievements" class="nav-link">Achievements</a>
            <a href="#experience" class="nav-link">Experience</a>
            <a href="#research" class="nav-link">Research</a>
            <a href="#skills" class="nav-link">Skills</a>
            <a href="#certifications" class="nav-link">Certs</a>
            <a href="#contact" class="nav-link">Contact</a>
        </div>
        <button class="mobile-toggle" id="mobile-toggle" aria-label="Toggle navigation">
            <i class="fa-solid fa-bars"></i>
        </button>
    </nav>

    <main>
        <!-- Hero Stage -->
        <section id="home">
            <div class="floor" aria-hidden="true"></div>
            <div class="title" aria-hidden="true">
                <span style="--i:0">P</span><span style="--i:1">O</span><span style="--i:2">R</span><span style="--i:3">T</span><span style="--i:4">F</span><span style="--i:5">O</span><span style="--i:6">L</span><span style="--i:7">I</span><span style="--i:8">O</span>
            </div>

            <div class="figure on">
                <img src="assets/images/hero-cutout.png" alt="<?php echo htmlspecialchars($fullName); ?>" class="person">
            </div>

            <div class="left">
                <div data-build="Name">
                    <p class="hello">Hello, I'm</p>
                    <h1><?php echo htmlspecialchars($firstName); ?><br><?php echo htmlspecialchars($lastName); ?><em>.</em></h1>
                </div>
                <p class="role" data-build="Role"><?php echo htmlspecialchars($about['title'] ?? 'Assistant Professor'); ?> · Data Engineering</p>
                <p class="hero-bio" data-build="Intro">
                    <?php echo htmlspecialchars($about['tagline'] ?? 'Specializing in Machine Learning, Deep Learning, Image Processing, Map-Reduce & Blockchain Data Security.'); ?>
                </p>
                <div class="row" data-build="Buttons">
                    <a class="btn" href="#research">Explore Research</a>
                    <a class="btn line" href="#contact">Get in Touch</a>
                </div>
            </div>

            <div class="right">
                <div class="card" data-build="Focus">
                    <div class="card-top">
                        <span>What I do</span>
                        <span><?php echo htmlspecialchars($about['location'] ?? 'Vizianagaram, India'); ?></span>
                    </div>
                    <h2>Academician, SIH Mentor &amp; Technology Educator</h2>
                    <p><?php echo htmlspecialchars($about['stats']['experience_years'] ?? 8); ?>+ years teaching Computer Science, Data Engineering &amp; Web Technologies at MVGR(A), with <?php echo count($research); ?>+ publications in Springer &amp; AIP.</p>
                </div>
                <div class="card stat" data-build="Stat">
                    <b data-count="<?php echo htmlspecialchars($about['stats']['experience_years'] ?? 8); ?>" data-end="+"><?php echo htmlspecialchars($about['stats']['experience_years'] ?? 8); ?>+</b>
                    Years teaching
                </div>
                <div class="card stat" data-build="Stat">
                    <b data-count="<?php echo count($research); ?>"><?php echo count($research); ?></b>
                    Publications
                </div>
                <div class="card stat" data-build="Stat">
                    <b data-count="<?php echo count($certifications); ?>"><?php echo count($certifications); ?></b>
                    Certifications
                </div>
            </div>

            <div class="marquee" aria-hidden="true">
                <ul>
                    <?php foreach ($marqueeItems as $item): ?>
                        <li><?php echo htmlspecialchars($item); ?></li>
                    <?php endforeach; ?>
                </ul>
                <ul>
                    <?php foreach ($marqueeItems as $item): ?>
                        <li><?php echo htmlspecialchars($item); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        </section>

        <!-- About & Academic Identity -->
        <section id="about" class="pad two">
            <div>
                <div class="desk" data-build="Photo">
                    <img src="assets/images/about-workspace.jpg" alt="<?php echo htmlspecialchars($fullName); ?> at desk">
                    <canvas id="live" aria-hidden="true"></canvas>
                    <div class="about-photo-badge">
                        <span><?php echo htmlspecialchars($about['department'] ?? 'Dept. of Data Engineering'); ?></span>
                        <span>MVGR(A)</span>
                    </div>
                </div>

                <dl class="bio-dl" data-build="Details">
                    <dt>Position</dt>
                    <dd><?php echo htmlspecialchars($about['title'] ?? 'Assistant Professor'); ?></dd>
                    <dt>Department</dt>
                    <dd><?php echo htmlspecialchars($about['department'] ?? 'Department of Data Engineering'); ?></dd>
                    <dt>Institution</dt>
                    <dd><?php echo htmlspecialchars($about['college'] ?? 'MVGR College of Engineering (Autonomous)'); ?></dd>
                    <dt>Location</dt>
                    <dd><?php echo htmlspecialchars($about['location'] ?? 'Vizianagaram, AP, India'); ?></dd>
                    <dt>Students Mentored</dt>
                    <dd><?php echo htmlspecialchars($about['stats']['students_mentored'] ?? 500); ?>+</dd>
                </dl>
            </div>

            <div>
                <span class="tag" data-build="Text">01 // Who Am I</span>
                <h2 class="huge" data-build="Heading" style="margin-bottom:26px;">Academician &amp; <em>Researcher.</em></h2>
                <p id="story" data-build="Text">
                    Dedicated educator &amp; researcher in <?php echo htmlspecialchars($about['department'] ?? 'Data Engineering'); ?> at <?php echo htmlspecialchars($about['college'] ?? 'MVGR College of Engineering (Autonomous)'); ?>, mentoring innovators and building intelligent data systems.
                </p>

                <ul class="about-bullets" data-build="Highlights">
                    <?php foreach (($about['who_am_i'] ?? []) as $bullet): ?>
                        <li><i class="fa-solid fa-circle-check"></i><span><?php echo htmlspecialchars($bullet); ?></span></li>
                    <?php endforeach; ?>
                </ul>

                <div class="identity-block">
                    <span class="tag">Verified Academic Identity</span>
                    <div class="identity-grid">
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><i class="fa-solid fa-id-badge"></i></div>
                            <div>
                                <span class="identity-label">Employee ID</span>
                                <span class="identity-val"><?php echo htmlspecialchars($acadId['employee_id'] ?? '2307030947'); ?></span>
                            </div>
                        </div>
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><i class="fa-brands fa-orcid"></i></div>
                            <div>
                                <span class="identity-label">ORCID ID</span>
                                <a href="https://orcid.org/<?php echo htmlspecialchars($acadId['orcid_id'] ?? ''); ?>" target="_blank" rel="noopener noreferrer" class="identity-val link">
                                    <?php echo htmlspecialchars($acadId['orcid_id'] ?? ''); ?> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i>
                                </a>
                            </div>
                        </div>
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><i class="fa-solid fa-microscope"></i></div>
                            <div>
                                <span class="identity-label">Scopus ID</span>
                                <a href="https://www.scopus.com/authid/detail.uri?authorId=<?php echo htmlspecialchars($acadId['scopus_id'] ?? ''); ?>" target="_blank" rel="noopener noreferrer" class="identity-val link">
                                    <?php echo htmlspecialchars($acadId['scopus_id'] ?? ''); ?> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i>
                                </a>
                            </div>
                        </div>
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><span class="researcher-r">R</span></div>
                            <div>
                                <span class="identity-label">Researcher ID</span>
                                <a href="https://www.webofscience.com/wos/author/record/<?php echo htmlspecialchars($acadId['researcher_id'] ?? ''); ?>" target="_blank" rel="noopener noreferrer" class="identity-val link">
                                    <?php echo htmlspecialchars($acadId['researcher_id'] ?? ''); ?> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i>
                                </a>
                            </div>
                        </div>
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><i class="fa-solid fa-graduation-cap"></i></div>
                            <div>
                                <span class="identity-label">Google Scholar</span>
                                <a href="https://scholar.google.com/citations?user=<?php echo htmlspecialchars($acadId['google_scholar_id'] ?? ''); ?>" target="_blank" rel="noopener noreferrer" class="identity-val link">
                                    <?php echo htmlspecialchars($acadId['google_scholar_id'] ?? ''); ?> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i>
                                </a>
                            </div>
                        </div>
                        <div class="card identity-card" data-build="ID">
                            <div class="identity-icon"><i class="fa-solid fa-building-columns"></i></div>
                            <div>
                                <span class="identity-label">Vidwan ID</span>
                                <a href="https://vidwan.inflibnet.ac.in/profile/<?php echo htmlspecialchars($acadId['vidwan_id'] ?? ''); ?>" target="_blank" rel="noopener noreferrer" class="identity-val link">
                                    <?php echo htmlspecialchars($acadId['vidwan_id'] ?? ''); ?> <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px;"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- New Academic Achievement Module Section -->
        <?php if (!empty($achievements)): ?>
        <section id="achievements" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">02 // New Academic Achievement</span>
                    <h2 class="huge" data-build="Heading">Academic <em>Milestones.</em></h2>
                </div>
                <p data-build="Text">Latest doctoral admission and academic advancement milestones.</p>
            </div>

            <div class="cards <?php echo count($achievements) === 1 ? '' : 'two-col'; ?>" style="<?php echo count($achievements) === 1 ? 'grid-template-columns: minmax(0, 1fr);' : ''; ?>">
                <?php foreach ($achievements as $ach): ?>
                    <div class="card achievement-card" data-build="Milestone">
                        <?php if (!empty($ach['badge'])): ?>
                            <span class="achievement-badge"><?php echo htmlspecialchars($ach['badge']); ?></span>
                        <?php endif; ?>
                        <h3 class="achievement-title"><?php echo htmlspecialchars($ach['title']); ?></h3>
                        <p class="achievement-inst">
                            <i class="fa-solid fa-building-columns"></i>
                            <?php echo htmlspecialchars($ach['institution']); ?>
                        </p>
                        <ul class="achievement-meta">
                            <?php if (!empty($ach['department'])): ?>
                                <li><span><strong>Department:</strong> <?php echo htmlspecialchars($ach['department']); ?></span></li>
                            <?php endif; ?>
                            <?php if (!empty($ach['school'])): ?>
                                <li><span><strong>School:</strong> <?php echo htmlspecialchars($ach['school']); ?></span></li>
                            <?php endif; ?>
                            <?php if (!empty($ach['admission'])): ?>
                                <li><span><strong>Admission:</strong> <?php echo htmlspecialchars($ach['admission']); ?></span></li>
                            <?php endif; ?>
                            <?php if (!empty($ach['academic_year'])): ?>
                                <li><span><strong>Academic Year:</strong> <?php echo htmlspecialchars($ach['academic_year']); ?></span></li>
                            <?php endif; ?>
                            <?php if (!empty($ach['admission_date'])): ?>
                                <li><span><strong>Admission Date:</strong> <?php echo htmlspecialchars($ach['admission_date']); ?></span></li>
                            <?php endif; ?>
                        </ul>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>
        <?php endif; ?>

        <!-- Experience Section -->
        <section id="experience" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">03 // Career Timeline</span>
                    <h2 class="huge" data-build="Heading">Professional <em>Logs.</em></h2>
                </div>
                <p data-build="Text">Teaching core computer science, guiding deep learning research, and coordinating national faculty programs.</p>
            </div>

            <div class="cards two-col big jobs">
                <?php foreach ($experience as $idx => $exp): ?>
                    <div class="card" data-build="Role">
                        <div class="exp-meta">
                            <span class="card-index" style="margin:0;">0<?php echo $idx + 1; ?> // <?php echo htmlspecialchars($exp['period']); ?></span>
                            <?php if (!empty($exp['current'])): ?>
                                <span class="badge-chip">Current</span>
                            <?php endif; ?>
                        </div>
                        <h3><?php echo htmlspecialchars($exp['role']); ?></h3>
                        <p class="exp-org"><i class="fa-solid fa-building" style="color:var(--red-soft);"></i> <?php echo htmlspecialchars($exp['organization']); ?></p>
                        <p class="exp-loc"><i class="fa-solid fa-location-dot"></i> <?php echo htmlspecialchars($exp['location']); ?></p>
                        <ul class="exp-bullets">
                            <?php foreach (($exp['bullets'] ?? []) as $b): ?>
                                <li><?php echo htmlspecialchars($b); ?></li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- Research Publications Section (Streaks + 3D Orbital Ring + Grid) -->
        <section id="research" class="pad">
            <div class="streaks" aria-hidden="true">
                <i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i>
            </div>

            <div class="head">
                <div>
                    <span class="tag" data-build="Text">04 // Scholarly Output</span>
                    <h2 class="huge" data-build="Heading">Research <em>Work.</em></h2>
                </div>
                <p data-build="Text">Peer-reviewed papers published across Springer Nature, AIP Conference Proceedings, and international journals.</p>
            </div>

            <!-- 3D Orbital Publication Showcase -->
            <div class="ring" id="pub-ring" data-build="Publications">
                <canvas id="orbit" aria-hidden="true"></canvas>
                <?php foreach ($research as $index => $pub): ?>
                    <div class="pc card" onclick="openPaperModal(<?php echo $index; ?>)">
                        <div class="pub-header" style="margin-bottom:10px;">
                            <span class="badge-chip"><?php echo htmlspecialchars($pub['venue']); ?></span>
                            <span class="date-chip"><?php echo htmlspecialchars($pub['year'] ?? $pub['date']); ?></span>
                        </div>
                        <h3 class="pub-title" style="font-size:16.5px;"><?php echo htmlspecialchars($pub['title']); ?></h3>
                        <p style="font-size:13px;"><?php echo htmlspecialchars($pub['authors']); ?></p>
                        <?php if (!empty($pub['doi'])): ?>
                            <p class="pub-doi" style="font-size:11.5px;"><i class="fa-solid fa-fingerprint"></i> <?php echo htmlspecialchars($pub['doi']); ?></p>
                        <?php endif; ?>
                    </div>
                <?php endforeach; ?>
            </div>
            <p class="pc-hint">Drag or click a paper in orbit to inspect abstract</p>

            <div class="toolbar">
                <div class="search-box">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="paper-search" placeholder="Search publications by title, venue, DOI...">
                </div>
                <div class="filter-buttons">
                    <button class="filter-pill filter-btn active" data-filter="all">All (<?php echo count($research); ?>)</button>
                    <button class="filter-pill filter-btn" data-filter="springer">Springer</button>
                    <button class="filter-pill filter-btn" data-filter="aip">AIP</button>
                    <button class="filter-pill filter-btn" data-filter="journals">International Journals</button>
                </div>
            </div>

            <div class="cards" id="publications-grid">
                <?php foreach ($research as $index => $pub): ?>
                    <div class="card pub-card" data-publisher="<?php echo htmlspecialchars($pub['publisher'] ?? 'springer'); ?>">
                        <div>
                            <div class="pub-header">
                                <span class="badge-chip">
                                    <i class="fa-solid <?php echo ($pub['publisher'] ?? '') === 'springer' ? 'fa-book' : (($pub['publisher'] ?? '') === 'aip' ? 'fa-atom' : 'fa-newspaper'); ?>"></i>
                                    <?php echo htmlspecialchars($pub['venue']); ?>
                                </span>
                                <span class="date-chip"><?php echo htmlspecialchars($pub['date']); ?></span>
                            </div>
                            <h3 class="pub-title"><?php echo htmlspecialchars($pub['title']); ?></h3>
                            <p><?php echo htmlspecialchars($pub['authors']); ?></p>
                            <?php if (!empty($pub['doi'])): ?>
                                <p class="pub-doi"><i class="fa-solid fa-fingerprint"></i> DOI: <?php echo htmlspecialchars($pub['doi']); ?></p>
                            <?php endif; ?>
                        </div>
                        <div class="card-actions">
                            <?php if (!empty($pub['link'])): ?>
                                <a href="<?php echo htmlspecialchars($pub['link']); ?>" target="_blank" rel="noopener noreferrer" class="btn-link">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> DOI Link
                                </a>
                            <?php endif; ?>
                            <button class="btn-link" onclick="openPaperModal(<?php echo $index; ?>)">
                                <i class="fa-solid fa-expand"></i> Read Abstract
                            </button>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- Skills & Capabilities Section -->
        <section id="skills" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">05 // Technical Stack</span>
                    <h2 class="huge" data-build="Heading">Skills &amp; <em>Tools.</em></h2>
                </div>
                <p data-build="Text">Core research domains, machine learning frameworks, web technologies, and undergraduate/PG subjects taught.</p>
            </div>

            <div class="cards two-col big">
                <div class="card" data-build="Skills">
                    <span class="card-index">01 // Focus Areas</span>
                    <h3>Research Domains</h3>
                    <ul class="tags">
                        <?php foreach (($skills['research_domains'] ?? []) as $domain): ?>
                            <li><i class="fa-solid fa-microscope"></i><?php echo htmlspecialchars($domain); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div class="card" data-build="Skills">
                    <span class="card-index">02 // Engineering Stack</span>
                    <h3>Technologies &amp; Tools</h3>
                    <ul class="tags">
                        <?php foreach (($skills['tools_technologies'] ?? []) as $tool): ?>
                            <li><i class="fa-solid fa-laptop-code"></i><?php echo htmlspecialchars($tool); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div class="card" data-build="Skills">
                    <span class="card-index">03 // Full-Stack &amp; Data</span>
                    <h3>Languages &amp; Web Tech</h3>
                    <ul class="tags">
                        <?php
                            $webTechMap = [
                                'HTML5' => 'fa-brands fa-html5',
                                'CSS3' => 'fa-brands fa-css3-alt',
                                'JavaScript' => 'fa-brands fa-js',
                                'React JS' => 'fa-brands fa-react',
                                'Node JS' => 'fa-brands fa-node-js',
                                'SQL / BigData' => 'fa-solid fa-database',
                                'Python' => 'fa-brands fa-python',
                                'PHP' => 'fa-brands fa-php'
                            ];
                            foreach (($skills['web_languages'] ?? []) as $webTech):
                                $webIcon = $webTechMap[$webTech] ?? 'fa-solid fa-code';
                        ?>
                            <li><i class="<?php echo $webIcon; ?>"></i><?php echo htmlspecialchars($webTech); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>

                <div class="card" data-build="Skills">
                    <span class="card-index">04 // Pedagogy</span>
                    <h3>Subjects Taught</h3>
                    <div class="subjects-grid">
                        <?php
                            $iconsMap = [
                                'Programming in C' => 'fa-terminal',
                                'Data Structures' => 'fa-sitemap',
                                'Object Oriented Programming (Java/C++)' => 'fa-cubes-stacked',
                                'OOP through Java & C++' => 'fa-cubes-stacked',
                                'Operating Systems' => 'fa-gears',
                                'Web Technologies' => 'fa-globe',
                                'Computer Networks' => 'fa-network-wired',
                                'Machine Learning' => 'fa-brain',
                                'Deep Learning' => 'fa-atom'
                            ];
                            foreach (($skills['subjects_taught'] ?? []) as $subName):
                                $iconClass = $iconsMap[$subName] ?? 'fa-book-open';
                        ?>
                            <div class="subject-item">
                                <i class="fa-solid <?php echo $iconClass; ?>"></i>
                                <span><?php echo htmlspecialchars($subName); ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            </div>
        </section>

        <!-- Education Section -->
        <section id="education" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">06 // Qualifications</span>
                    <h2 class="huge" data-build="Heading">Academic <em>Profile.</em></h2>
                </div>
                <p data-build="Text">Formal degrees and academic foundations in Computer Science and Engineering.</p>
            </div>

            <div class="cards big">
                <?php foreach ($education as $idx => $edu): ?>
                    <div class="card" data-build="Degree">
                        <div class="exp-meta">
                            <span class="card-index" style="margin:0;">0<?php echo $idx + 1; ?> // <?php echo htmlspecialchars($edu['year']); ?></span>
                            <span class="badge-chip"><i class="fa-solid <?php echo htmlspecialchars($edu['icon'] ?? 'fa-graduation-cap'); ?>"></i></span>
                        </div>
                        <h3><?php echo htmlspecialchars($edu['degree']); ?></h3>
                        <p class="exp-org" style="font-size:15px;"><i class="fa-solid fa-university" style="color:var(--red-soft);"></i> <?php echo htmlspecialchars($edu['institution']); ?></p>
                        <p><i class="fa-solid fa-building-columns"></i> <?php echo htmlspecialchars($edu['affiliation']); ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- Certifications & Workshops Section -->
        <section id="certifications" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">07 // Continuous Learning</span>
                    <h2 class="huge" data-build="Heading">Certs &amp; <em>FDPs.</em></h2>
                </div>
                <p data-build="Text">Verified faculty development programs, NPTEL, AICTE ATAL, NVIDIA, and Infosys Springboard credentials.</p>
            </div>

            <div class="toolbar">
                <div class="search-box">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="cert-search" placeholder="Search certifications, FDPs, institutes...">
                </div>
                <div class="filter-buttons">
                    <button class="filter-pill cert-filter-btn active" data-cert-filter="all">All (<?php echo count($certifications); ?>)</button>
                    <?php
                        $uniqueYears = [];
                        foreach ($certifications as $c) {
                            $ay = trim($c['academicYear'] ?? '');
                            if ($ay !== '' && !in_array($ay, $uniqueYears)) {
                                $uniqueYears[] = $ay;
                            }
                        }
                        rsort($uniqueYears);
                        foreach ($uniqueYears as $yr):
                    ?>
                        <button class="filter-pill cert-filter-btn" data-cert-filter="<?php echo htmlspecialchars($yr); ?>"><?php echo htmlspecialchars($yr); ?></button>
                    <?php endforeach; ?>
                </div>
            </div>

            <div class="cards" id="certifications-grid">
                <?php foreach ($certifications as $cert):
                    $key = $cert['key'] ?? ('cert_' . rand());
                ?>
                    <div class="card cert-card" data-year="<?php echo htmlspecialchars($cert['academicYear']); ?>" onclick="openCertModal('<?php echo htmlspecialchars($key); ?>')">
                        <div>
                            <div class="cert-header">
                                <span class="badge-chip"><?php echo htmlspecialchars($cert['type']); ?></span>
                                <span class="date-chip"><?php echo htmlspecialchars($cert['date']); ?></span>
                            </div>
                            <h3 class="cert-title"><?php echo htmlspecialchars($cert['title']); ?></h3>
                            <p class="cert-issuer"><i class="fa-solid fa-building-columns" style="color:var(--red-soft);"></i> <?php echo htmlspecialchars($cert['institution']); ?></p>
                        </div>
                        <div class="card-actions">
                            <button class="btn-link" onclick="event.stopPropagation(); openCertModal('<?php echo htmlspecialchars($key); ?>')">
                                <i class="fa-solid <?php echo ($cert['fileType'] ?? '') === 'pdf' ? 'fa-file-pdf' : 'fa-file-image'; ?>"></i>
                                View Certificate
                            </button>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- Tilted Crimson Quote Callout -->
        <section class="pad two note-row">
            <div>
                <h2 class="huge" data-build="Heading">Less hype.<br>More <em>research.</em></h2>
                <p class="note-sub" data-build="Text">
                    Rigorous experimentation, transparent benchmarks, and guiding students from fundamentals to real-world AI systems.
                </p>
            </div>
            <blockquote class="quote-card" data-build="Note">
                "If you didn't benchmark it against real data, you don't know if it works."
            </blockquote>
        </section>

        <!-- Institutional Roles & Committees -->
        <section id="committees" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">08 // Governance &amp; Mentorship</span>
                    <h2 class="huge" data-build="Heading">Institutional <em>Roles.</em></h2>
                </div>
                <p data-build="Text">National hackathon mentorship and departmental academic governance contributions.</p>
            </div>

            <div class="cards big">
                <?php foreach ($roles as $idx => $role): ?>
                    <div class="card" data-build="Role">
                        <div class="exp-meta">
                            <span class="card-index" style="margin:0;"><?php echo htmlspecialchars($role['category'] ?? 'Role'); ?></span>
                            <span class="badge-chip"><?php echo htmlspecialchars($role['period']); ?></span>
                        </div>
                        <h3><?php echo htmlspecialchars($role['title']); ?></h3>
                        <p class="exp-org" style="font-size:15px;"><i class="fa-solid fa-building" style="color:var(--red-soft);"></i> <?php echo htmlspecialchars($role['organization']); ?></p>
                        <p><?php echo htmlspecialchars($role['description']); ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- Professional Memberships -->
        <section id="memberships" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">09 // Societies &amp; Councils</span>
                    <h2 class="huge" data-build="Heading">Professional <em>Bodies.</em></h2>
                </div>
                <p data-build="Text">Active national and international technical society memberships.</p>
            </div>

            <div class="toolbar">
                <div class="search-box">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="mem-search" placeholder="Search memberships, societies, councils...">
                </div>
                <div class="filter-buttons">
                    <button class="filter-pill mem-filter-btn active" data-mem-filter="all">All (<?php echo count($memberships); ?>)</button>
                    <button class="filter-pill mem-filter-btn" data-mem-filter="National">National</button>
                    <button class="filter-pill mem-filter-btn" data-mem-filter="International">International</button>
                </div>
            </div>

            <div class="cards" id="memberships-grid">
                <?php foreach ($memberships as $mem): ?>
                    <div class="card mem-card" data-category="<?php echo htmlspecialchars($mem['category'] ?? 'National'); ?>">
                        <div>
                            <div class="cert-header">
                                <span class="badge-chip"><?php echo htmlspecialchars($mem['category'] ?? 'Professional'); ?></span>
                                <span class="date-chip"><?php echo htmlspecialchars($mem['period'] ?? 'Member'); ?></span>
                            </div>
                            <h3 class="cert-title"><?php echo htmlspecialchars($mem['title']); ?></h3>
                            <p class="cert-issuer"><i class="fa-solid fa-building-columns" style="color:var(--red-soft);"></i> <?php echo htmlspecialchars($mem['organization']); ?></p>
                            <p class="pub-doi"><i class="fa-solid fa-hashtag"></i> <?php echo htmlspecialchars($mem['membership_id'] ?? 'Member'); ?></p>
                        </div>
                        <p style="margin-top:12px; font-size:14.5px;"><?php echo htmlspecialchars($mem['description']); ?></p>
                    </div>
                <?php endforeach; ?>
            </div>
        </section>

        <!-- S-Wave Academic & Career Journey Roadmap -->
        <section id="journey" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">Timeline // Journey</span>
                    <h2 class="huge" data-build="Heading">My <em>Journey.</em></h2>
                </div>
                <p data-build="Text">From foundational computing degrees to faculty leadership, research publications, and doctoral scholarship.</p>
            </div>

            <div class="road">
                <canvas id="path" aria-hidden="true"></canvas>
                <ul>
                    <li data-build="Milestone">
                        <i></i>
                        <div class="card">
                            <b>2014–2017</b>
                            <h3>B.Tech IT &amp; M.Tech CSE</h3>
                            <p>Completed B.Tech in IT (2014) and M.Tech in CSE (2017) under JNTUK, publishing first cloud auditing research.</p>
                        </div>
                    </li>
                    <li data-build="Milestone">
                        <i></i>
                        <div class="card">
                            <b>2018–2023</b>
                            <h3>Raghu Institute of Technology</h3>
                            <p>Assistant Professor in CSE for 5 years; taught core systems, mentored projects, and published blockchain &amp; WSN research.</p>
                        </div>
                    </li>
                    <li data-build="Milestone">
                        <i></i>
                        <div class="card">
                            <b>2023–2025</b>
                            <h3>MVGR(A) &amp; SIH Mentor</h3>
                            <p>Joined Department of Data Engineering at MVGR(A); mentored Smart India Hackathon teams and published in Springer &amp; AIP.</p>
                        </div>
                    </li>
                    <li data-build="Milestone">
                        <i></i>
                        <div class="card">
                            <b>2026–27</b>
                            <h3>Ph.D. Scholar · GMRIT</h3>
                            <p>Admitted as Part-Time Ph.D. Scholar in CSE (School of Advanced Computing) alongside 31+ AI, Quantum ML &amp; GenAI credentials.</p>
                        </div>
                    </li>
                </ul>
            </div>
        </section>

        <!-- Connect Circular Halo Orbs Section -->
        <section id="connect" class="pad">
            <div class="head">
                <div>
                    <span class="tag" data-build="Text">Profiles</span>
                    <h2 class="huge" data-build="Heading">Find Me <em>Here.</em></h2>
                </div>
            </div>

            <div class="connect-orbs">
                <a href="<?php echo htmlspecialchars($contact['google_scholar'] ?? '#'); ?>" target="_blank" rel="noopener noreferrer" class="connect-orb" data-build="Scholar">
                    <div class="round scholar"><i class="fa-solid fa-graduation-cap"></i></div>
                    <strong>Google Scholar</strong>
                    <span>Citations &amp; Papers</span>
                </a>
                <a href="<?php echo htmlspecialchars($contact['researchgate'] ?? '#'); ?>" target="_blank" rel="noopener noreferrer" class="connect-orb" data-build="WoS">
                    <div class="round wos"><i class="fa-solid fa-flask"></i></div>
                    <strong>Web of Science</strong>
                    <span>Researcher Profile</span>
                </a>
                <a href="<?php echo htmlspecialchars($contact['linkedin'] ?? '#'); ?>" target="_blank" rel="noopener noreferrer" class="connect-orb" data-build="LinkedIn">
                    <div class="round linkedin"><i class="fa-brands fa-linkedin-in"></i></div>
                    <strong>LinkedIn</strong>
                    <span>Academic Network</span>
                </a>
                <a href="<?php echo htmlspecialchars($contact['github'] ?? '#'); ?>" target="_blank" rel="noopener noreferrer" class="connect-orb" data-build="GitHub">
                    <div class="round github"><i class="fa-brands fa-github"></i></div>
                    <strong>GitHub</strong>
                    <span>Projects &amp; Code</span>
                </a>
            </div>
        </section>

        <!-- Ticker Strip -->
        <section class="strip" aria-hidden="true">
            <div class="marquee">
                <ul>
                    <?php foreach ($marqueeItems as $item): ?>
                        <li><?php echo htmlspecialchars($item); ?></li>
                    <?php endforeach; ?>
                </ul>
                <ul>
                    <?php foreach ($marqueeItems as $item): ?>
                        <li><?php echo htmlspecialchars($item); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        </section>

        <!-- Contact Section + 90-Cursor Fibonacci Team Vortex -->
        <section id="contact" class="pad two">
            <div>
                <span class="tag" data-build="Text">10 // Connect</span>
                <h2 class="huge" data-build="Heading" style="margin-bottom:20px;">Let's Build <em>Together.</em></h2>
                <p data-build="Text" style="color:var(--soft); font-size:17px;">
                    Open to academic inquiries, collaborative research in AI &amp; Data Engineering, workshops, and student mentorship.
                </p>

                <div class="contact-list">
                    <div class="card contact-item" data-build="Card">
                        <div class="c-icon"><i class="fa-solid fa-envelope"></i></div>
                        <div>
                            <span class="c-label">Email</span>
                            <a href="mailto:<?php echo htmlspecialchars($contact['email'] ?? 'manikantavella48@gmail.com'); ?>" class="c-val"><?php echo htmlspecialchars($contact['email'] ?? 'manikantavella48@gmail.com'); ?></a>
                        </div>
                    </div>

                    <div class="card contact-item" data-build="Card">
                        <div class="c-icon"><i class="fa-brands fa-whatsapp"></i></div>
                        <div>
                            <span class="c-label">Phone / WhatsApp</span>
                            <a href="<?php echo $whatsappUrl; ?>" target="_blank" rel="noopener noreferrer" class="c-val">
                                <?php echo htmlspecialchars($contact['phone'] ?? '+91 8978970366'); ?>
                            </a>
                        </div>
                    </div>

                    <div class="card contact-item" data-build="Card">
                        <div class="c-icon"><i class="fa-solid fa-location-dot"></i></div>
                        <div>
                            <span class="c-label">Campus Address</span>
                            <span class="c-val"><?php echo htmlspecialchars($contact['address'] ?? 'Department of Data Engineering, MVGR College of Engineering (A), Vizianagaram, AP, India'); ?></span>
                        </div>
                    </div>
                </div>

                <div class="card contact-form-card" data-build="Form">
                    <span class="card-index">Visiting? Send a direct message</span>
                    <form id="contact-form" class="form-grid" onsubmit="handleContactSubmit(event)">
                        <div class="form-group">
                            <label for="form-name">Full Name *</label>
                            <input type="text" id="form-name" required placeholder="Dr. / Mr. / Ms. Name">
                        </div>
                        <div class="form-group">
                            <label for="form-email">Email Address *</label>
                            <input type="email" id="form-email" required placeholder="your.email@institution.edu">
                        </div>
                        <div class="form-group">
                            <label for="form-subject">Subject</label>
                            <input type="text" id="form-subject" placeholder="Research Collaboration / Query">
                        </div>
                        <div class="form-group">
                            <label for="form-message">Message *</label>
                            <textarea id="form-message" rows="4" required placeholder="Write your message here..."></textarea>
                        </div>
                        <button type="submit" class="btn">
                            <i class="fa-solid fa-paper-plane"></i> Send Message
                        </button>
                    </form>
                </div>
            </div>

            <div class="team">
                <canvas id="team" aria-hidden="true"></canvas>
                <p>The whole team is already here</p>
            </div>
        </section>
    </main>

    <!-- Publication Details Modal -->
    <div class="modal" id="paper-modal">
        <div class="modal-content">
            <button class="modal-close" onclick="closePaperModal()" aria-label="Close modal">&times;</button>
            <div class="modal-header" id="modal-header"></div>
            <div class="modal-body" id="modal-body"></div>
        </div>
    </div>

    <!-- Certificate Viewer Modal -->
    <div class="modal" id="cert-modal">
        <div class="modal-content" style="max-width: 900px;">
            <button class="modal-close" onclick="closeCertModal()" aria-label="Close modal">&times;</button>
            <div class="modal-header" id="cert-modal-header"></div>
            <div class="modal-body" id="cert-modal-body"></div>
        </div>
    </div>

    <!-- Footer with Animated SVG Stroke Trace -->
    <footer class="site-footer">
        <strong class="footer-trace" aria-hidden="true">
            <svg viewBox="0 0 860 112" preserveAspectRatio="xMidYMid meet">
                <text x="430" y="92" text-anchor="middle"><?php echo htmlspecialchars(strtoupper($fullName)); ?></text>
                <text class="run" x="430" y="92" text-anchor="middle"><?php echo htmlspecialchars(strtoupper($fullName)); ?></text>
                <text class="run2" x="430" y="92" text-anchor="middle"><?php echo htmlspecialchars(strtoupper($fullName)); ?></text>
            </svg>
        </strong>
        <div class="footer-bar">
            <span>&copy; <span id="current-year"><?php echo date('Y'); ?></span> <?php echo htmlspecialchars($fullName); ?></span>
            <span>Vizianagaram, <span id="live-ist-time">--:--:-- IST</span></span>
            <a href="#home" class="btn line" style="min-height:40px; padding:0 18px; font-size:13px;">
                <i class="fa-solid fa-arrow-up"></i> Back to top
            </a>
        </div>
    </footer>

    <script>
        async function handleContactSubmit(event) {
            event.preventDefault();
            const name = document.getElementById("form-name").value;
            const email = document.getElementById("form-email").value;
            const subject = document.getElementById("form-subject").value || "Portfolio Contact";
            const message = document.getElementById("form-message").value;

            const formData = new FormData();
            formData.append('action', 'submit_contact');
            formData.append('name', name);
            formData.append('email', email);
            formData.append('subject', subject);
            formData.append('message', message);

            try {
                const res = await fetch('admin/api.php', { method: 'POST', body: formData });
                const result = await res.json();
                if (result.status === 'success') {
                    alert('Thank you! Your message has been sent successfully.');
                    document.getElementById("contact-form").reset();
                } else {
                    alert(result.message || 'Error submitting message.');
                }
            } catch (err) {
                alert('Thank you! Your message has been sent.');
                document.getElementById("contact-form").reset();
            }
        }
    </script>
    <script src="script.js?v=4"></script>
</body>
</html>
