<script setup lang="ts">
// หน้าเดียว ประกอบจาก content/site.yml + work/*.md + sections/*.md ตามลำดับใน site.order
const { data: site } = await useAsyncData('site', () => queryCollection('site').first())
const { data: work } = await useAsyncData('work', () => queryCollection('work').order('stem', 'ASC').all())
const { data: sections } = await useAsyncData('sections', () =>
  queryCollection('sections').where('draft', '<>', true).order('stem', 'ASC').all(),
)
</script>

<template>
  <div v-if="site">
    <SiteNav :items="site.nav" />

    <HeroSection :site="site" />

    <main>
      <template v-for="key in site.order" :key="key">
        <!-- ผลงานเด่น -->
        <section v-if="key === 'work' && work" id="work">
          <div class="wrap">
            <SectionHead :eyebrow="site.work.eyebrow" :title="site.work.title" :sub="site.work.sub" />
            <CaseStudy v-for="(c, i) in work" :key="c.id" :doc="c" :flip="i % 2 === 1" :edge="i === 0" />
          </div>
        </section>

        <!-- โปรเจกต์อื่น -->
        <section v-else-if="key === 'projects'" id="projects" class="tight">
          <div class="wrap">
            <SectionHead :eyebrow="site.projects.eyebrow" :title="site.projects.title" />
            <div class="grid3">
              <div v-for="p in site.projects.items" :key="p.name" class="card glass hover reveal">
                <h3>{{ p.name }}</h3>
                <p>{{ p.desc }}</p>
                <StackPills :items="p.stack" />
                <LinkRow :links="p.links" />
              </div>
            </div>
          </div>
        </section>

        <!-- วิธีทำงาน -->
        <section v-else-if="key === 'process'" id="process">
          <div class="wrap">
            <SectionHead :eyebrow="site.process.eyebrow" :title="site.process.title" :sub="site.process.sub" />
            <div class="steps">
              <div v-for="s in site.process.steps" :key="s.title" class="step glass hover reveal">
                <h3>{{ s.title }}</h3>
                <p>{{ s.text }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ทักษะ -->
        <section v-else-if="key === 'skills'" id="skills">
          <div class="wrap">
            <SectionHead :eyebrow="site.skills.eyebrow" :title="site.skills.title" />
            <div class="skills">
              <div v-for="g in site.skills.groups" :key="g.name" class="sk glass hover reveal">
                <h3>{{ g.name }}</h3>
                <p>{{ g.items }}</p>
              </div>
            </div>
          </div>
        </section>

        <!-- ประวัติ -->
        <section v-else-if="key === 'timeline'" id="timeline" class="tight">
          <div class="wrap">
            <SectionHead :eyebrow="site.timeline.eyebrow" :title="site.timeline.title" />
            <div class="tl reveal">
              <div v-for="r in site.timeline.rows" :key="r.when + r.what" class="row">
                <time>{{ r.when }}</time>
                <div><b>{{ r.what }}</b> — {{ r.where }}<p>{{ r.text }}</p></div>
              </div>
            </div>
            <div class="awards reveal"><span v-for="a in site.timeline.awards" :key="a">{{ a }}</span></div>
          </div>
        </section>

        <!-- section ที่เพิ่มเองจาก sections/*.md -->
        <template v-else-if="key === 'sections' && sections">
          <section v-for="x in sections" :id="x.stem.replace(/^\d+-/, '')" :key="x.id" class="tight">
            <div class="wrap">
              <SectionHead :eyebrow="x.eyebrow" :title="x.title ?? ''" />
              <div class="paras reveal"><ContentRenderer :value="x" /></div>
              <div v-if="x.cards?.length" class="cards2">
                <a v-for="c in x.cards" :key="c.title" class="glass hover reveal" :href="c.href || '#'" v-bind="extAttrs(c.href)">
                  <b>{{ c.title }}</b><span>{{ c.text }}</span>
                </a>
              </div>
            </div>
          </section>
        </template>

        <!-- ติดต่อ -->
        <ContactBlock v-else-if="key === 'contact'" :contact="site.contact" />
      </template>
    </main>

    <footer>
      <div class="wrap"><span>{{ site.footer.left }}</span><span>{{ site.footer.right }}</span></div>
    </footer>
  </div>
</template>
