(() => {
  'use strict';
  const HC = (globalThis.HyperbolicCosmos = globalThis.HyperbolicCosmos || {});
  HC.data = HC.data || {};

  const TREE_OF_LIFE = {
  id: 'tree-of-life',
  title: 'Tree of Life',
  subtitle: '3.8 billion years of phylogeny in ℍ²',
  defaultTiling: { p: 7, q: 3, motif: 0 },
  palette: {
    origin: '#f4c15d',
    bacteria: '#3dd6c6',
    archaea: '#a78bfa',
    protista: '#5eead4',
    plantae: '#6ee787',
    fungi: '#fb923c',
    invertebrata: '#38bdf8',
    arthropoda: '#60a5fa',
    mollusca: '#c084fc',
    vertebrata: '#f472b6',
    sauropsida: '#fbbf24',
    mammalia: '#f87171',
    hominina: '#fde68a'
  },
  root: {
    id: 'luca',
    name: 'LUCA',
    latin: 'Last Universal Common Ancestor',
    mya: 3800,
    rank: 'Root',
    clade: 'origin',
    extinct: false,
    note: 'The ancestral cellular population from which all living organisms descend, already equipped with DNA, ribosomes, ATP synthase, and the universal genetic code. Likely inhabited hydrothermal environments before the split between Bacteria and Archaea.',
    children: [
      {
        id: 'bacteria',
        name: 'Bacteria',
        latin: 'Bacteria',
        mya: 3500,
        rank: 'Domain',
        clade: 'bacteria',
        extinct: false,
        note: 'Prokaryotic microbes enclosed by peptidoglycan cell walls and ester-linked lipid membranes. They dominate global biogeochemical cycles and gave rise to both mitochondria and chloroplasts via endosymbiosis.',
        children: [
          {
            id: 'cyanobacteria',
            name: 'Cyanobacteria',
            latin: 'Cyanobacteriota',
            mya: 2700,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'The inventors of oxygenic photosynthesis, splitting water and releasing molecular oxygen that triggered Earth’s Great Oxidation Event. An engulfed cyanobacterium became the ancestral plastid of plants and algae.',
            children: [
              {
                id: 'gloeobacter',
                name: 'Gloeobacter',
                latin: 'Gloeobacter violaceus',
                mya: 2400,
                rank: 'Genus',
                clade: 'bacteria',
                extinct: false,
                note: 'A deeply branching cyanobacterium that lacks internal thylakoid membranes and houses its photosynthetic machinery directly in the cytoplasmic membrane. It offers a living window into early oxygenic phototrophs.'
              },
              {
                id: 'nostoc',
                name: 'Nostoc',
                latin: 'Nostoc commune',
                mya: 1800,
                rank: 'Genus',
                clade: 'bacteria',
                extinct: false,
                note: 'Filamentous cyanobacteria that differentiate specialized thick-walled heterocysts to fix atmospheric nitrogen inside anaerobic microchambers. Many species form symbiotic associations with hornworts, cycads, and fungi.'
              },
              {
                id: 'prochlorococcus',
                name: 'Prochlorococcus',
                latin: 'Prochlorococcus marinus',
                mya: 800,
                rank: 'Species',
                clade: 'bacteria',
                extinct: false,
                note: 'The smallest and most abundant photosynthetic organism on Earth, numbering roughly 10^27 cells across sunlit oligotrophic oceans. Together with Synechococcus, it generates a massive share of marine primary productivity.'
              }
            ]
          },
          {
            id: 'proteobacteria',
            name: 'Proteobacteria',
            latin: 'Pseudomonadota',
            mya: 3000,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'The most metabolically diverse bacterial phylum, encompassing nitrogen fixers, purple phototrophs, deep-sea chemosymbionts, and human gut commensals. Its alpha class gave rise to the eukaryotic mitochondrion.',
            children: [
              {
                id: 'alphaproteobacteria',
                name: 'Alphaproteobacteria',
                latin: 'Alphaproteobacteria',
                mya: 2400,
                rank: 'Class',
                clade: 'bacteria',
                extinct: false,
                note: 'A vast class spanning root-nodule symbionts, pelagic oligotrophs, and intracellular parasites. Phylogenomic evidence places the proto-mitochondrial endosymbiont within or sister to this class.',
                children: [
                  {
                    id: 'rickettsiales',
                    name: 'Rickettsiales',
                    latin: 'Rickettsiales',
                    mya: 1800,
                    rank: 'Order',
                    clade: 'bacteria',
                    extinct: false,
                    note: 'Obligate intracellular bacteria with highly streamlined genomes adapted to host cytoplasm. Their reductive genome evolution closely mirrors early stages of mitochondrial domestication.'
                  },
                  {
                    id: 'rhizobium',
                    name: 'Rhizobium',
                    latin: 'Rhizobium leguminosarum',
                    mya: 120,
                    rank: 'Genus',
                    clade: 'bacteria',
                    extinct: false,
                    note: 'Soil bacteria that colonize legume root nodules and convert inert atmospheric N2 into bioavailable ammonia. In return, host plants supply sugars and oxygen-buffering leghemoglobin.'
                  },
                  {
                    id: 'wolbachia',
                    name: 'Wolbachia',
                    latin: 'Wolbachia pipientis',
                    mya: 200,
                    rank: 'Genus',
                    clade: 'bacteria',
                    extinct: false,
                    note: 'Inherited cytoplasmically across millions of arthropod and nematode species, making it one of Earth’s most widespread endosymbionts. It manipulates host reproduction through cytoplasmic incompatibility and feminization.'
                  }
                ]
              },
              {
                id: 'gammaproteobacteria',
                name: 'Gammaproteobacteria',
                latin: 'Gammaproteobacteria',
                mya: 2000,
                rank: 'Class',
                clade: 'bacteria',
                extinct: false,
                note: 'An ecologically prominent class uniting enteric rods, bioluminescent marine symbionts, and sulfur-oxidizing hydrothermal vent bacteria. Many members serve as foundational models in molecular genetics.',
                children: [
                  {
                    id: 'vibrio-fischeri',
                    name: 'Vibrio fischeri',
                    latin: 'Aliivibrio fischeri',
                    mya: 400,
                    rank: 'Species',
                    clade: 'bacteria',
                    extinct: false,
                    note: 'Bioluminescent marine bacterium famous for quorum sensing, glowing only once population density crosses a threshold inside the Hawaiian bobtail squid’s light organ. Its light camouflages the nocturnal squid via counter-illumination.'
                  },
                  {
                    id: 'escherichia-coli',
                    name: 'Escherichia coli',
                    latin: 'Escherichia coli',
                    mya: 100,
                    rank: 'Species',
                    clade: 'bacteria',
                    extinct: false,
                    note: 'Facultatively anaerobic gut bacterium whose rapid doubling time made it the Rosetta Stone of molecular biology. Experiments in E. coli unveiled DNA replication, the lac operon, and CRISPR mechanisms.'
                  }
                ]
              },
              {
                id: 'helicobacter',
                name: 'Helicobacter',
                latin: 'Helicobacter pylori',
                mya: 100,
                rank: 'Species',
                clade: 'bacteria',
                extinct: false,
                note: 'Spiral campylobacterote bacterium that survives stomach acidity by secreting urease to generate a neutralizing ammonia cloud. It has co-evolved with humans for over 100,000 years, tracing ancient human migrations.'
              },
              {
                id: 'myxobacteria',
                name: 'Myxobacteria',
                latin: 'Myxococcus xanthus',
                mya: 800,
                rank: 'Order',
                clade: 'bacteria',
                extinct: false,
                note: 'Social wolf-pack soil bacteria that glide cooperatively and secrete hydrolytic enzymes to lyse prey microbes. Under starvation, tens of thousands aggregate into sculpted fruiting bodies filled with hardy myxospores.'
              }
            ]
          },
          {
            id: 'actinobacteria',
            name: 'Actinobacteria',
            latin: 'Actinomycetota',
            mya: 2600,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'High-GC Gram-positive bacteria often forming branching filaments resembling fungal hyphae. Soil actinomycetes synthesize the majority of clinically deployed natural antibiotics.',
            children: [
              {
                id: 'streptomyces',
                name: 'Streptomyces',
                latin: 'Streptomyces coelicolor',
                mya: 450,
                rank: 'Genus',
                clade: 'bacteria',
                extinct: false,
                note: 'Filamentous soil bacteria carrying linear chromosomes rich in biosynthetic gene clusters for streptomycin, tetracycline, and geosmin—the earthy scent of rain. Leafcutter ants cultivate them as antifungal armor.'
              },
              {
                id: 'mycobacterium',
                name: 'Mycobacterium',
                latin: 'Mycobacterium tuberculosis',
                mya: 150,
                rank: 'Genus',
                clade: 'bacteria',
                extinct: false,
                note: 'Waxy-walled bacilli fortified with long-chain mycolic acids that resist desiccation, disinfectants, and macrophage digestion. Includes slow-growing environmental saprophytes and major pathogens.'
              }
            ]
          },
          {
            id: 'firmicutes',
            name: 'Firmicutes',
            latin: 'Bacillota',
            mya: 2700,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'Low-GC Gram-positive bacteria renowned for forming metabolically dormant endospores capable of surviving boiling, desiccation, and millennia of dormancy. Dominate vertebrate gut microbiomes alongside Bacteroidota.',
            children: [
              {
                id: 'bacillus',
                name: 'Bacillus subtilis',
                latin: 'Bacillus subtilis',
                mya: 500,
                rank: 'Species',
                clade: 'bacteria',
                extinct: false,
                note: 'A canonical model for bacterial differentiation, genetic competence, and asymmetric endospore formation. Spores preserve DNA against UV radiation using small acid-soluble proteins.'
              },
              {
                id: 'clostridium',
                name: 'Clostridium',
                latin: 'Clostridium acetobutylicum',
                mya: 800,
                rank: 'Genus',
                clade: 'bacteria',
                extinct: false,
                note: 'Obligately anaerobic spore-formers carrying out diverse fermentations, solvent production, and cellulose breakdown. Certain species produce the most potent neurotoxins known.'
              }
            ]
          },
          {
            id: 'deinococcota',
            name: 'Deinococcota',
            latin: 'Deinococcota',
            mya: 2400,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'Polyextremophilic bacteria tolerant of extreme ionizing radiation, oxidative stress, and geothermal heat. Their protective DNA repair networks and manganese complexes inspire astrobiology research.',
            children: [
              {
                id: 'deinococcus-radiodurans',
                name: 'Deinococcus radiodurans',
                latin: 'Deinococcus radiodurans',
                mya: 1200,
                rank: 'Species',
                clade: 'bacteria',
                extinct: false,
                note: 'Nicknamed "Conan the Bacterium," it survives thousands of grays of ionizing radiation by reassembling shattered chromosomes from multiple redundant genome copies within hours. Evolved this resilience primarily as an adaptation to extreme desiccation.'
              },
              {
                id: 'thermus-aquaticus',
                name: 'Thermus aquaticus',
                latin: 'Thermus aquaticus',
                mya: 1000,
                rank: 'Species',
                clade: 'bacteria',
                extinct: false,
                note: 'Discovered in Yellowstone’s Lower Geyser Basin hot springs, this thermophile yielded heat-stable Taq DNA polymerase. Taq polymerase transformed genetics by automating the polymerase chain reaction (PCR).'
              }
            ]
          },
          {
            id: 'thermotoga',
            name: 'Thermotoga',
            latin: 'Thermotoga maritima',
            mya: 2500,
            rank: 'Species',
            clade: 'bacteria',
            extinct: false,
            note: 'Deep-branching hyperthermophilic rod wrapped in a loose outer membrane sheath ("toga") thriving at 80 °C near marine hydrothermal vents. Nearly a fifth of its genome reflects ancient horizontal gene transfer with Archaea.'
          },
          {
            id: 'spirochaetes',
            name: 'Spirochaetes',
            latin: 'Spirochaetota',
            mya: 2200,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'Helical bacteria propelled by internal periplasmic endoflagella that twist the cell body like a corkscrew to drill through viscous mucus and tissues. Includes Borrelia burgdorferi and Treponema.'
          },
          {
            id: 'bacteroidota',
            name: 'Bacteroidota',
            latin: 'Bacteroidota',
            mya: 2200,
            rank: 'Phylum',
            clade: 'bacteria',
            extinct: false,
            note: 'Gram-negative polysaccharide specialists that digest complex marine algae and dietary plant fibers in mammalian colons. Many deploy gliding motility complexes along solid surfaces.'
          }
        ]
      },
      {
        id: 'archaea',
        name: 'Archaea',
        latin: 'Archaea',
        mya: 3500,
        rank: 'Domain',
        clade: 'archaea',
        extinct: false,
        note: 'Prokaryotes distinguished by ether-linked isoprenoid membrane lipids, lack of peptidoglycan, and eukaryotic-like transcription and translation machinery. Once thought restricted to extremophiles, they inhabit oceans, soils, and animal guts worldwide.',
        children: [
          {
            id: 'asgardarchaeota',
            name: 'Asgardarchaeota',
            latin: 'Asgardarchaeota',
            mya: 2400,
            rank: 'Superphylum',
            clade: 'archaea',
            extinct: false,
            note: 'Marine and sediment-dwelling archaea bearing a rich toolkit of "Eukaryotic Signature Proteins" including actin homologs, ESCRT complexes, and ubiquitin systems. Eukaryotes likely emerged directly from within this archaeal radiation.',
            children: [
              {
                id: 'lokiarchaeota',
                name: 'Lokiarchaeota',
                latin: 'Promethearchaeota',
                mya: 2100,
                rank: 'Phylum',
                clade: 'archaea',
                extinct: false,
                note: 'First identified from deep-sea sediments near Loki’s Castle hydrothermal vents and later cultured as Prometheoarchaeum syntrophicum. Cultured cells extend branching tentacles to exchange metabolites with syntrophic bacteria.'
              },
              {
                id: 'heimdallarchaeota',
                name: 'Heimdallarchaeota',
                latin: 'Hodarchaeales',
                mya: 2000,
                rank: 'Clade',
                clade: 'archaea',
                extinct: false,
                note: 'Phylogenomic analyses repeatedly identify Heimdallarchaeia—and specifically Hodarchaeales—as the closest known archaeal sister lineage to Eukaryota. Their genomes encode expanded vesicular trafficking and chromatin proteins.'
              },
              {
                id: 'odinarchaeota',
                name: 'Odinarchaeota',
                latin: 'Odinarchaeia',
                mya: 2200,
                rank: 'Class',
                clade: 'archaea',
                extinct: false,
                note: 'Thermophilic Asgard archaea from geothermal sediments possessing an ancestral tubulin-like protein (OdinTubulin) bridging bacterial FtsZ and eukaryotic microtubules.'
              }
            ]
          },
          {
            id: 'tack-superphylum',
            name: 'TACK Superphylum',
            latin: 'Thermoproteota',
            mya: 2800,
            rank: 'Superphylum',
            clade: 'archaea',
            extinct: false,
            note: 'Major archaeal assemblage uniting Thaumarchaeota, Crenarchaeota, and Korarchaeota. Shares key informational and ESCRT cell-division genes with Asgard archaea and eukaryotes.',
            children: [
              {
                id: 'thaumarchaeota',
                name: 'Thaumarchaeota',
                latin: 'Nitrososphaerota',
                mya: 2200,
                rank: 'Phylum',
                clade: 'archaea',
                extinct: false,
                note: 'Chemolithoautotrophic ammonia-oxidizing archaea constituting up to 20% of all marine picoplankton. They play a central role in the global oceanic nitrogen cycle and produce unique crenarchaeol lipids.'
              },
              {
                id: 'sulfolobus',
                name: 'Sulfolobus',
                latin: 'Sulfolobus acidocaldarius',
                mya: 1500,
                rank: 'Genus',
                clade: 'archaea',
                extinct: false,
                note: 'Volcanic crenarchaeote thermoacidophile flourishing at 75–80 °C and pH 2–3 by oxidizing sulfur and iron. Serves as the flagship genetic model for archaeal DNA replication and CRISPR immunity.'
              }
            ]
          },
          {
            id: 'euryarchaeota',
            name: 'Euryarchaeota',
            latin: 'Methanobacteriota',
            mya: 3100,
            rank: 'Phylum',
            clade: 'archaea',
            extinct: false,
            note: 'Metabolically expansive archaeal lineage spanning strict methanogens, extreme halophiles, and deep-sea hyperthermophiles. Biological methanogenesis dates back more than three billion years.',
            children: [
              {
                id: 'methanogens',
                name: 'Methanogens',
                latin: 'Methanobacteria',
                mya: 3000,
                rank: 'Clade',
                clade: 'archaea',
                extinct: false,
                note: 'Strict anaerobes generating ATP by reducing carbon dioxide, acetate, or methanol into methane gas. They dominate wetlands, anoxic marine sediments, and ruminant digestive tracts.',
                children: [
                  {
                    id: 'methanocaldococcus',
                    name: 'Methanocaldococcus',
                    latin: 'Methanocaldococcus jannaschii',
                    mya: 2200,
                    rank: 'Species',
                    clade: 'archaea',
                    extinct: false,
                    note: 'Deep-sea vent methanogen discovered near the East Pacific Rise and the first archaeon ever to have its genome completely sequenced in 1996. Its genome proved that archaeal replication and transcription resemble eukaryotes.'
                  }
                ]
              },
              {
                id: 'halobacteria',
                name: 'Halobacteria',
                latin: 'Halobacteria',
                mya: 1500,
                rank: 'Class',
                clade: 'archaea',
                extinct: false,
                note: 'Salt-loving archaea coloring hypersaline evaporation ponds vivid pink with carotenoids and harvesting sunlight directly via purple bacteriorhodopsin proton pumps.'
              },
              {
                id: 'pyrococcus-furiosus',
                name: 'Pyrococcus furiosus',
                latin: 'Pyrococcus furiosus',
                mya: 2000,
                rank: 'Species',
                clade: 'archaea',
                extinct: false,
                note: 'Rushing fireball hyperthermophile growing optimally at 100 °C in shallow marine geothermal vents. Yields ultra-high-fidelity Pfu DNA polymerase used in molecular cloning.'
              }
            ]
          },
          {
            id: 'nanoarchaeum',
            name: 'Nanoarchaeum',
            latin: 'Nanoarchaeum equitans',
            mya: 1800,
            rank: 'Species',
            clade: 'archaea',
            extinct: false,
            note: 'DPANN hyperthermophile only 400 nanometers across with a 490-kilobase genome lacking amino acid, lipid, and nucleotide synthesis. Lives as an obligate ectosymbiont attached to Ignicoccus hospitalis.'
          }
        ]
      },
      {
        id: 'eukaryota',
        name: 'Eukaryota',
        latin: 'Eukaryota',
        mya: 1850,
        rank: 'Domain',
        clade: 'protista',
        extinct: false,
        note: 'Nucleated organisms forged by endosymbiosis between an Asgard-related archaeal host and an alphaproteobacterial ancestor of mitochondria. Compartmentalized membranes, linear chromosomes, and a dynamic cytoskeleton enabled complex multicellularity.',
        children: [
          {
            id: 'excavata',
            name: 'Excavata',
            latin: 'Discoba & Metamonada',
            mya: 1700,
            rank: 'Clade',
            clade: 'protista',
            extinct: false,
            note: 'Early-diverging flagellated protists typically bearing a ventral feeding groove. Encompasses photosynthetic euglenids, kinetoplastid parasites, and anaerobic metamonads with reduced mitochondria.',
            children: [
              {
                id: 'euglena',
                name: 'Euglena',
                latin: 'Euglena viridis',
                mya: 600,
                rank: 'Genus',
                clade: 'protista',
                extinct: false,
                note: 'Mixotrophic freshwater flagellate steered by a photoreceptor eyespot toward light for its green-algal secondary plastids. Capable of switching from photosynthesis to heterotrophy in darkness.'
              },
              {
                id: 'trypanosoma',
                name: 'Trypanosoma',
                latin: 'Trypanosoma brucei',
                mya: 400,
                rank: 'Species',
                clade: 'protista',
                extinct: false,
                note: 'Kinetoplastid parasite transmitted by tsetse flies, packing mitochondrial DNA into an intricate interlocking catenane network. Evades host antibodies by cycling through hundreds of surface glycoprotein genes.'
              }
            ]
          },
          {
            id: 'sar',
            name: 'SAR Supergroup',
            latin: 'Stramenopiles-Alveolata-Rhizaria',
            mya: 1500,
            rank: 'Clade',
            clade: 'protista',
            extinct: false,
            note: 'Vast eukaryotic supergroup uniting Stramenopiles, Alveolates, and Rhizarians, spanning microscopic plankton to towering marine kelp forests. Ancestral lineages acquired complex red-algal plastids via secondary endosymbiosis.',
            children: [
              {
                id: 'stramenopiles',
                name: 'Stramenopiles',
                latin: 'Stramenopiles',
                mya: 1200,
                rank: 'Clade',
                clade: 'protista',
                extinct: false,
                note: 'Heterokont protists characterized by paired flagella—one smooth and one adorned with tripartite tubular hairs. Ranges from microscopic diatoms to 45-meter giant kelp and fungus-like water molds.',
                children: [
                  {
                    id: 'diatoms',
                    name: 'Diatoms',
                    latin: 'Bacillariophyta',
                    mya: 250,
                    rank: 'Phylum',
                    clade: 'protista',
                    extinct: false,
                    note: 'Unicellular algae encased in ornate, nanoporous silica cell walls called frustules that fit together like Petri dishes. Responsible for roughly 20% of all carbon fixation and oxygen production on Earth.'
                  },
                  {
                    id: 'giant-kelp',
                    name: 'Giant Kelp',
                    latin: 'Macrocystis pyrifera',
                    mya: 30,
                    rank: 'Species',
                    clade: 'protista',
                    extinct: false,
                    note: 'The largest brown alga and fastest-growing marine autotroph, extending up to 60 centimeters per day via gas-filled pneumatocysts. Forms three-dimensional underwater forests sustaining rich coastal ecosystems.'
                  }
                ]
              },
              {
                id: 'alveolata',
                name: 'Alveolata',
                latin: 'Alveolata',
                mya: 1250,
                rank: 'Clade',
                clade: 'protista',
                extinct: false,
                note: 'Single-celled eukaryotes supported by flattened cortical vesicles called alveoli beneath the plasma membrane. Unites dinoflagellates, ciliates, and apicomplexan parasites.',
                children: [
                  {
                    id: 'dinoflagellata',
                    name: 'Dinoflagellates',
                    latin: 'Dinoflagellata',
                    mya: 600,
                    rank: 'Phylum',
                    clade: 'protista',
                    extinct: false,
                    note: 'Armored marine plankton propelled by two perpendicular flagella and possessing permanently condensed liquid-crystalline chromosomes lacking standard histones. Include critical reef symbionts and bioluminescent bloomers.',
                    children: [
                      {
                        id: 'noctiluca',
                        name: 'Noctiluca',
                        latin: 'Noctiluca scintillans',
                        mya: 200,
                        rank: 'Species',
                        clade: 'protista',
                        extinct: false,
                        note: 'Large heterotrophic dinoflagellate known as "Sea Sparkle" that flashes electric blue when agitated by breaking waves or swimmers. Shear stress triggers luciferin-luciferase light flashes inside specialized scintillon organelles.'
                      },
                      {
                        id: 'symbiodinium',
                        name: 'Symbiodinium',
                        latin: 'Symbiodiniaceae',
                        mya: 160,
                        rank: 'Family',
                        clade: 'protista',
                        extinct: false,
                        note: 'Photosynthetic zooxanthellae living intracellularly inside reef-building corals, giant clams, and jellyfish. Supply up to 90% of a coral’s metabolic energy until thermal stress induces bleaching.'
                      }
                    ]
                  },
                  {
                    id: 'apicomplexa',
                    name: 'Apicomplexa',
                    latin: 'Apicomplexa',
                    mya: 700,
                    rank: 'Phylum',
                    clade: 'protista',
                    extinct: false,
                    note: 'Obligate intracellular parasites such as Plasmodium falciparum, carrying a non-photosynthetic relict plastid called the apicoplast inherited from a red-algal ancestor.'
                  },
                  {
                    id: 'ciliophora',
                    name: 'Ciliates',
                    latin: 'Ciliophora',
                    mya: 1000,
                    rank: 'Phylum',
                    clade: 'protista',
                    extinct: false,
                    note: 'Rapid-swimming protists like Paramecium featuring nuclear dimorphism: a tiny germline micronucleus and a massively polyploid somatic macronucleus.'
                  }
                ]
              },
              {
                id: 'foraminifera',
                name: 'Foraminifera',
                latin: 'Foraminifera',
                mya: 540,
                rank: 'Phylum',
                clade: 'protista',
                extinct: false,
                note: 'Rhizarian marine protists extending fine pseudopodia from multichambered calcium carbonate tests whose oxygen isotope ratios preserve millions of years of ocean temperature history.'
              }
            ]
          },
          {
            id: 'amoebozoa',
            name: 'Amoebozoa',
            latin: 'Amoebozoa',
            mya: 1500,
            rank: 'Phylum',
            clade: 'protista',
            extinct: false,
            note: 'Lobose amoebae and slime molds that crawl by cytoplasmic streaming driven by actin-myosin networks. Evolved multicellular fruiting structures independently of fungi and animals.',
            children: [
              {
                id: 'physarum-polycephalum',
                name: 'Physarum Slime Mold',
                latin: 'Physarum polycephalum',
                mya: 600,
                rank: 'Species',
                clade: 'protista',
                extinct: false,
                note: 'A single macroscopic multinucleate cell that pulses rhythmically to navigate mazes and build shortest-path transport networks without a nervous system. Capable of externalizing spatial memory via extracellular slime trails.'
              },
              {
                id: 'dictyostelium',
                name: 'Dictyostelium',
                latin: 'Dictyostelium discoideum',
                mya: 600,
                rank: 'Species',
                clade: 'protista',
                extinct: false,
                note: 'Social amoeba living solo when bacteria are plentiful, then aggregating via cAMP waves into a migrating multicellular slug that sacrifices stalk cells to disperse spores.'
              }
            ]
          },
          {
            id: 'archaeplastida',
            name: 'Archaeplastida',
            latin: 'Archaeplastida',
            mya: 1600,
            rank: 'Clade',
            clade: 'plantae',
            extinct: false,
            note: 'The primary plastid supergroup descended from a single ancient eukaryote that engulfed and domesticated a cyanobacterium. Encompasses glaucophytes, red algae, green algae, and all land plants.',
            children: [
              {
                id: 'rhodophyta',
                name: 'Red Algae',
                latin: 'Rhodophyta',
                mya: 1200,
                rank: 'Phylum',
                clade: 'plantae',
                extinct: false,
                note: 'Ancient flagellum-free photosynthetic lineage colored crimson by phycoerythrin pigments that capture blue light in deep waters. Red-algal plastids were later transferred horizontally into stramenopiles and dinoflagellates.'
              },
              {
                id: 'viridiplantae',
                name: 'Viridiplantae',
                latin: 'Viridiplantae',
                mya: 1100,
                rank: 'Kingdom',
                clade: 'plantae',
                extinct: false,
                note: 'Green plants united by chlorophylls a and b, starch stored inside plastids, and cellulose-rich cell walls. Split into marine/freshwater chlorophyte algae and the streptophyte clade that conquered land.',
                children: [
                  {
                    id: 'chlorophyta',
                    name: 'Green Algae',
                    latin: 'Chlorophyta',
                    mya: 1000,
                    rank: 'Phylum',
                    clade: 'plantae',
                    extinct: false,
                    note: 'Aquatic green algae spanning unicellular flagellates, colonial spheres, and leafy seaweeds. Provided foundational insight into chloroplast genetics and light-gated channelrhodopsins.',
                    children: [
                      {
                        id: 'chlamydomonas',
                        name: 'Chlamydomonas',
                        latin: 'Chlamydomonas reinhardtii',
                        mya: 600,
                        rank: 'Species',
                        clade: 'plantae',
                        extinct: false,
                        note: 'Biflagellate green alga whose light-sensing channelrhodopsin proteins were adapted by neuroscientists to create optogenetics.'
                      },
                      {
                        id: 'volvox',
                        name: 'Volvox',
                        latin: 'Volvox carteri',
                        mya: 200,
                        rank: 'Species',
                        clade: 'plantae',
                        extinct: false,
                        note: 'Hollow spherical colonies of thousands of coordinated flagellated cells with dedicated somatic and reproductive cell types, serving as a model for the origin of multicellularity.'
                      }
                    ]
                  },
                  {
                    id: 'embryophyta',
                    name: 'Land Plants',
                    latin: 'Embryophyta',
                    mya: 470,
                    rank: 'Clade',
                    clade: 'plantae',
                    extinct: false,
                    note: 'Streptophytes that colonized Ordovician continents with waxy cuticles, stomata, and protected multicellular embryos. Their terrestrial expansion drew down atmospheric CO2 and built Earth’s first soils.',
                    children: [
                      {
                        id: 'bryophytes',
                        name: 'Bryophytes',
                        latin: 'Bryophyta & Marchantiophyta',
                        mya: 460,
                        rank: 'Clade',
                        clade: 'plantae',
                        extinct: false,
                        note: 'Non-vascular pioneer land plants—mosses, liverworts, and hornworts—with dominant haploid gametophyte generations. Rely on thin water films for flagellated sperm fertilization.',
                        children: [
                          {
                            id: 'sphagnum',
                            name: 'Sphagnum Moss',
                            latin: 'Sphagnum',
                            mya: 300,
                            rank: 'Genus',
                            clade: 'plantae',
                            extinct: false,
                            note: 'Peat-forming moss whose dead hyaline cells hold over 20 times their dry weight in water while acidifying surrounding bogs. Northern Sphagnum peatlands store roughly a third of global soil carbon.'
                          },
                          {
                            id: 'marchantia',
                            name: 'Liverworts',
                            latin: 'Marchantia polymorpha',
                            mya: 420,
                            rank: 'Species',
                            clade: 'plantae',
                            extinct: false,
                            note: 'Flattened thalloid liverwort using simple air pores instead of guard-celled stomata, preserving ancestral land-plant developmental genetics.'
                          }
                        ]
                      },
                      {
                        id: 'tracheophyta',
                        name: 'Vascular Plants',
                        latin: 'Tracheophyta',
                        mya: 430,
                        rank: 'Clade',
                        clade: 'plantae',
                        extinct: false,
                        note: 'Plants armed with lignified xylem and phloem conduits, allowing upright stature, deep roots, and towering forest canopies. Dominated by the diploid sporophyte generation.',
                        children: [
                          {
                            id: 'lycopodiopsida',
                            name: 'Clubmosses',
                            latin: 'Lycopodiopsida',
                            mya: 410,
                            rank: 'Class',
                            clade: 'plantae',
                            extinct: false,
                            note: 'Earliest surviving vascular plant branch, bearing single-veined microphylls. Giant tree-sized relatives like Lepidodendron built the Carboniferous coal swamps.'
                          },
                          {
                            id: 'polypodiopsida',
                            name: 'Ferns',
                            latin: 'Polypodiopsida',
                            mya: 390,
                            rank: 'Class',
                            clade: 'plantae',
                            extinct: false,
                            note: 'Spore-dispersing vascular plants with unfurling fiddlehead fronds and broad veined megaphylls. Span delicate epiphytes to tree ferns towering over Southern Hemisphere understories.'
                          },
                          {
                            id: 'spermatophyta',
                            name: 'Seed Plants',
                            latin: 'Spermatophyta',
                            mya: 360,
                            rank: 'Clade',
                            clade: 'plantae',
                            extinct: false,
                            note: 'Vascular plants that decoupled reproduction from standing water through pollen grains and nutrient-packed, protective seeds. Split into naked-seed gymnosperms and flowering angiosperms.',
                            children: [
                              {
                                id: 'gymnosperms',
                                name: 'Gymnosperms',
                                latin: 'Gymnospermae',
                                mya: 315,
                                rank: 'Clade',
                                clade: 'plantae',
                                extinct: false,
                                note: 'Seed plants bearing exposed ovules on cone scales or stalks rather than inside enclosed fruits. Ruled Mesozoic forests before the Cretaceous rise of flowering plants.',
                                children: [
                                  {
                                    id: 'cycadophyta',
                                    name: 'Cycads',
                                    latin: 'Cycadophyta',
                                    mya: 280,
                                    rank: 'Phylum',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Palm-like Mesozoic survivors with stout trunks, pinnate fronds, and large cones pollinated by specialized beetles. Along with Ginkgo, they retain swimming multiflagellate sperm.'
                                  },
                                  {
                                    id: 'ginkgo-biloba',
                                    name: 'Ginkgo biloba',
                                    latin: 'Ginkgo biloba',
                                    mya: 200,
                                    rank: 'Species',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Sole surviving member of Ginkgophyta, immediately recognizable by its fan-shaped dichotomously veined leaves. Fossils from the Jurassic are virtually indistinguishable from living trees.'
                                  },
                                  {
                                    id: 'pinophyta',
                                    name: 'Conifers',
                                    latin: 'Pinophyta',
                                    mya: 300,
                                    rank: 'Phylum',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Cone-bearing evergreen trees dominating boreal taiga and temperate rainforests with needle leaves and wind-borne pollen. Include Earth’s tallest and oldest living individual organisms.',
                                    children: [
                                      {
                                        id: 'sequoia-sempervirens',
                                        name: 'Coast Redwood',
                                        latin: 'Sequoia sempervirens',
                                        mya: 20,
                                        rank: 'Species',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'The tallest living trees on Earth, exceeding 115 meters by harvesting Pacific coastal fog directly through upper-canopy needles. Possesses a huge hexaploid genome.'
                                      },
                                      {
                                        id: 'wollemi-pine',
                                        name: 'Wollemi Pine',
                                        latin: 'Wollemia nobilis',
                                        mya: 90,
                                        rank: 'Species',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Ancient Araucariaceae conifer thought extinct for millions of years until a small grove was discovered in a steep sandstone gorge in Australia in 1994. Features distinctive bubbly chocolate-colored bark.'
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                id: 'angiosperms',
                                name: 'Angiosperms',
                                latin: 'Angiospermae',
                                mya: 145,
                                rank: 'Clade',
                                clade: 'plantae',
                                extinct: false,
                                note: 'Flowering plants whose enclosed carpels, double fertilization, and rapid coevolution with insect pollinators transformed terrestrial biodiversity. Today comprise roughly 90% of all living land plant species.',
                                children: [
                                  {
                                    id: 'amborella',
                                    name: 'Amborella',
                                    latin: 'Amborella trichopoda',
                                    mya: 135,
                                    rank: 'Species',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Endemic understory shrub of New Caledonia representing the single living sister lineage to all other 300,000+ flowering plant species. Lacks true xylem vessels, relying instead on ancestral tracheids.'
                                  },
                                  {
                                    id: 'magnolia',
                                    name: 'Magnolia',
                                    latin: 'Magnolia grandiflora',
                                    mya: 95,
                                    rank: 'Genus',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Early-diverging magnoliid trees bearing spirally arranged tepals and tough carpels evolved before bees, relying heavily on beetle pollination.'
                                  },
                                  {
                                    id: 'monocots',
                                    name: 'Monocots',
                                    latin: 'Monocotyledoneae',
                                    mya: 125,
                                    rank: 'Clade',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'Flowering plants characterized by a single embryonic seed leaf, parallel leaf veins, and trimerous floral whorls. Encompasses grasses, palms, lilies, and orchids.',
                                    children: [
                                      {
                                        id: 'poaceae',
                                        name: 'Grasses',
                                        latin: 'Poaceae',
                                        mya: 66,
                                        rank: 'Family',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Wind-pollinated monocots with silica-reinforced blades and basal meristems tolerant of fire and grazing. Expanded into vast savanna grasslands and underpin human agriculture.',
                                        children: [
                                          {
                                            id: 'oryza-sativa',
                                            name: 'Rice',
                                            latin: 'Oryza sativa',
                                            mya: 10,
                                            rank: 'Species',
                                            clade: 'plantae',
                                            extinct: false,
                                            note: 'Semi-aquatic cereal grass domesticated in the Yangtze basin roughly 9,000 years ago, now supplying over a fifth of all calories consumed by humanity.'
                                          },
                                          {
                                            id: 'triticum',
                                            name: 'Wheat',
                                            latin: 'Triticum aestivum',
                                            mya: 8,
                                            rank: 'Species',
                                            clade: 'plantae',
                                            extinct: false,
                                            note: 'Hexaploid bread wheat formed through natural hybridizations among three wild Fertile Crescent grass genomes, foundational to Neolithic agriculture.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'orchidaceae',
                                        name: 'Orchids',
                                        latin: 'Orchidaceae',
                                        mya: 80,
                                        rank: 'Family',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'One of the two largest flowering plant families, renowned for bilateral flowers with modified labellum petals and dust-like seeds dependent on mycorrhizal fungi.',
                                        children: [
                                          {
                                            id: 'vanilla-planifolia',
                                            name: 'Vanilla Orchid',
                                            latin: 'Vanilla planifolia',
                                            mya: 25,
                                            rank: 'Species',
                                            clade: 'plantae',
                                            extinct: false,
                                            note: 'Climbing Mesoamerican orchid whose fermented seed pods produce natural vanillin. Requires specialized stingless bees or hand pollination to set fruit.'
                                          }
                                        ]
                                      }
                                    ]
                                  },
                                  {
                                    id: 'eudicots',
                                    name: 'Eudicots',
                                    latin: 'Eudicotyledoneae',
                                    mya: 125,
                                    rank: 'Clade',
                                    clade: 'plantae',
                                    extinct: false,
                                    note: 'The largest angiosperm clade (~75% of flowering species), united by tricolpate pollen grains with three longitudinal furrows. Spans temperate oaks, carnivorous herbs, and desert succulents.',
                                    children: [
                                      {
                                        id: 'nelumbo-nucifera',
                                        name: 'Sacred Lotus',
                                        latin: 'Nelumbo nucifera',
                                        mya: 65,
                                        rank: 'Species',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Basal eudicot aquatic plant famed for superhydrophobic self-cleaning leaves (the lotus effect) and seeds that remain viable for over 1,300 years. Its flowers actively thermoregulate to attract pollinators.'
                                      },
                                      {
                                        id: 'quercus',
                                        name: 'Oaks',
                                        latin: 'Quercus',
                                        mya: 55,
                                        rank: 'Genus',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Keystone Northern Hemisphere hardwood trees bearing tannin-rich acorns and engaging in widespread adaptive introgression across species boundaries.'
                                      },
                                      {
                                        id: 'dionaea-muscipula',
                                        name: 'Venus Flytrap',
                                        latin: 'Dionaea muscipula',
                                        mya: 30,
                                        rank: 'Species',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Carnivorous bog herb native to Carolina wetlands that counts two trigger-hair deflections within 20 seconds via action potentials before snapping shut in 100 milliseconds.'
                                      },
                                      {
                                        id: 'nepenthes',
                                        name: 'Tropical Pitcher Plant',
                                        latin: 'Nepenthes rajah',
                                        mya: 35,
                                        rank: 'Genus',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Paleotropical carnivorous vines forming slippery pitfall pitchers filled with digestive enzymes; giant Bornean species even catch nutrient-rich droppings from tree shrews.'
                                      },
                                      {
                                        id: 'rafflesia-arnoldii',
                                        name: 'Rafflesia arnoldii',
                                        latin: 'Rafflesia arnoldii',
                                        mya: 45,
                                        rank: 'Species',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Holoparasitic Sumatran plant lacking stems, roots, leaves, or chloroplast genomes, surviving inside Tetrastigma vines until erupting into Earth’s largest single flower—one meter wide and smelling of rotting flesh.'
                                      },
                                      {
                                        id: 'adansonia',
                                        name: 'Baobab',
                                        latin: 'Adansonia digitata',
                                        mya: 20,
                                        rank: 'Genus',
                                        clade: 'plantae',
                                        extinct: false,
                                        note: 'Iconic Malagasy and African savanna trees with massive water-storing fibrous trunks exceeding two millennia in age and bat-pollinated nocturnal blooms.'
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            id: 'opisthokonta',
            name: 'Opisthokonta',
            latin: 'Opisthokonta',
            mya: 1150,
            rank: 'Clade',
            clade: 'protista',
            extinct: false,
            note: 'The eukaryotic supergroup uniting Fungi and Animals alongside their unicellular relatives, named for a single posterior flagellum propelling cells forward from behind.',
            children: [
              {
                id: 'fungi',
                name: 'Fungi',
                latin: 'Fungi',
                mya: 1000,
                rank: 'Kingdom',
                clade: 'fungi',
                extinct: false,
                note: 'Absorptive heterotrophs armored with chitin cell walls that digest organic matter externally using secreted enzymes. Form essential mycorrhizal networks linking nearly 90% of land plants.',
                children: [
                  {
                    id: 'chytridiomycota',
                    name: 'Chytrids',
                    latin: 'Chytridiomycota',
                    mya: 900,
                    rank: 'Phylum',
                    clade: 'fungi',
                    extinct: false,
                    note: 'Early-diverging predominantly aquatic fungi retaining flagellated swimming zoospores—a trait lost in terrestrial fungal lineages.',
                    children: [
                      {
                        id: 'batrachochytrium',
                        name: 'Amphibian Chytrid',
                        latin: 'Batrachochytrium dendrobatidis',
                        mya: 100,
                        rank: 'Species',
                        clade: 'fungi',
                        extinct: false,
                        note: 'Keratin-digesting chytrid fungus whose global spread has driven catastrophic amphibian declines by disrupting cutaneous respiration and electrolyte balance.'
                      }
                    ]
                  },
                  {
                    id: 'mucoromycota',
                    name: 'Zygomycetes',
                    latin: 'Mucoromycota',
                    mya: 750,
                    rank: 'Phylum',
                    clade: 'fungi',
                    extinct: false,
                    note: 'Fast-growing terrestrial molds and root symbionts forming coenocytic hyphae mostly devoid of cross-walls and sexual zygospores.',
                    children: [
                      {
                        id: 'rhizopus',
                        name: 'Rhizopus',
                        latin: 'Rhizopus stolonifer',
                        mya: 300,
                        rank: 'Species',
                        clade: 'fungi',
                        extinct: false,
                        note: 'Ubiquitous black bread mold and classic Zygomycete model, dispersing dark sporangiospores rapidly across sugary plant tissues.'
                      }
                    ]
                  },
                  {
                    id: 'dikarya',
                    name: 'Dikarya',
                    latin: 'Dikarya',
                    mya: 650,
                    rank: 'Subkingdom',
                    clade: 'fungi',
                    extinct: false,
                    note: 'The vast majority of macroscopic fungi, named for their dikaryotic stage where two genetically distinct haploid nuclei coexist in each hyphal compartment prior to nuclear fusion.',
                    children: [
                      {
                        id: 'ascomycota',
                        name: 'Ascomycota',
                        latin: 'Ascomycota',
                        mya: 550,
                        rank: 'Phylum',
                        clade: 'fungi',
                        extinct: false,
                        note: 'Sac fungi producing sexual spores inside microscopic tube-shaped asci, encompassing yeasts, cup fungi, truffles, morels, and the fungal partners of most lichens.',
                        children: [
                          {
                            id: 'saccharomyces',
                            name: 'Saccharomyces',
                            latin: 'Saccharomyces cerevisiae',
                            mya: 100,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Unicellular budding yeast capable of rapid ethanol fermentation and the first eukaryote to have its complete genome sequenced in 1996. Drives bread baking, brewing, and cell-cycle genetics.'
                          },
                          {
                            id: 'penicillium',
                            name: 'Penicillium',
                            latin: 'Penicillium chrysogenum',
                            mya: 120,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Blue-green filamentous mold producing penicillin—the beta-lactam antibiotic discovered by Alexander Fleming in 1928 that revolutionized modern medicine.'
                          },
                          {
                            id: 'morchella',
                            name: 'Morel',
                            latin: 'Morchella esculenta',
                            mya: 125,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Prized honeycomb-capped spring mushroom whose complex life cycle alternates between mycorrhizal associations with forest trees and post-fire saprotrophic fruiting.'
                          },
                          {
                            id: 'ophiocordyceps',
                            name: 'Cordyceps',
                            latin: 'Ophiocordyceps unilateralis',
                            mya: 48,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Entomopathogenic "zombie-ant" fungus that infiltrates carpenter ant muscle fibers—leaving the brain intact—to compel a death grip atop sunlit leaves before erupting a spore stalk.'
                          }
                        ]
                      },
                      {
                        id: 'basidiomycota',
                        name: 'Basidiomycota',
                        latin: 'Basidiomycota',
                        mya: 500,
                        rank: 'Phylum',
                        clade: 'fungi',
                        extinct: false,
                        note: 'Club fungi bearing sexual basidiospores on microscopic club-like basidia, including gilled mushrooms, bracket fungi, puffballs, and Earth’s primary lignin-degrading wood rotters.',
                        children: [
                          {
                            id: 'armillaria-ostoyae',
                            name: 'Armillaria ostoyae',
                            latin: 'Armillaria ostoyae',
                            mya: 40,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'The "Humongous Fungus" of Oregon’s Malheur National Forest: a single clonal mycelial network spanning nearly 10 square kilometers and weighing hundreds of tons.'
                          },
                          {
                            id: 'amanita-muscaria',
                            name: 'Fly Agaric',
                            latin: 'Amanita muscaria',
                            mya: 45,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Iconic crimson-capped ectomycorrhizal mushroom dotted with white veil warts, forming nutrient-sharing symbioses with birch and pine roots while producing psychoactive muscimol.'
                          },
                          {
                            id: 'mycena-chlorophos',
                            name: 'Bioluminescent Mycena',
                            latin: 'Mycena chlorophos',
                            mya: 60,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Subtropical wood-decay mushroom emitting an eerie emerald-green glow at night through a fungal hispidin-luciferin pathway to attract nocturnal spore-dispersing insects.'
                          },
                          {
                            id: 'hericium-erinaceus',
                            name: "Lion's Mane",
                            latin: 'Hericium erinaceus',
                            mya: 35,
                            rank: 'Species',
                            clade: 'fungi',
                            extinct: false,
                            note: 'Cascading icicle-spined tooth fungus growing on temperate hardwoods, rich in bioactive hericenones and erinacines studied for nerve growth factor stimulation.'
                          }
                        ]
                      }
                    ]
                  }
                ]
              },
              {
                id: 'holozoa',
                name: 'Holozoa',
                latin: 'Holozoa',
                mya: 950,
                rank: 'Clade',
                clade: 'protista',
                extinct: false,
                note: 'The opisthokont branch embracing animals and their closest single-celled relatives, documenting how cell-adhesion cadherins and tyrosine kinases predated animal multicellularity.',
                children: [
                  {
                    id: 'choanoflagellata',
                    name: 'Choanoflagellates',
                    latin: 'Choanoflagellata',
                    mya: 850,
                    rank: 'Phylum',
                    clade: 'protista',
                    extinct: false,
                    note: 'The closest living unicellular and colonial cousins of all animals, using a microvillar collar surrounding a single beating flagellum to trap bacteria—virtually identical to sponge choanocytes.'
                  },
                  {
                    id: 'animalia',
                    name: 'Animalia',
                    latin: 'Metazoa',
                    mya: 780,
                    rank: 'Kingdom',
                    clade: 'invertebrata',
                    extinct: false,
                    note: 'Multicellular heterotrophs bound by collagen extracellular matrices, epithelia, and embryonic blastula development. Diversified explosively during the Ediacaran and Cambrian radiations.',
                    children: [
                      {
                        id: 'porifera',
                        name: 'Sponges',
                        latin: 'Porifera',
                        mya: 700,
                        rank: 'Phylum',
                        clade: 'invertebrata',
                        extinct: false,
                        note: 'Filter-feeding benthic animals lacking true tissues, muscles, or nerves, pumping vast seawater volumes through aquiferous canal networks lined with flagellated choanocytes.',
                        children: [
                          {
                            id: 'hexactinellida',
                            name: 'Glass Sponge',
                            latin: 'Euplectella aspergillum',
                            mya: 540,
                            rank: 'Class',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Deep-sea Venus’ flower basket sponge weaving exquisite silica-glass lattice skeletons whose optical fibers conduct light better than commercial telecom cables while resisting deep-ocean currents.'
                          }
                        ]
                      },
                      {
                        id: 'ctenophora',
                        name: 'Comb Jelly',
                        latin: 'Ctenophora',
                        mya: 680,
                        rank: 'Phylum',
                        clade: 'invertebrata',
                        extinct: false,
                        note: 'Translucent marine predators propelled by eight shimmering rows of fused ciliary comb plates that diffract rainbow light. Genomic analyses reveal a unique syncytial nerve net evolved independently with distinct peptide transmitters.'
                      },
                      {
                        id: 'cnidaria',
                        name: 'Cnidaria',
                        latin: 'Cnidaria',
                        mya: 620,
                        rank: 'Phylum',
                        clade: 'invertebrata',
                        extinct: false,
                        note: 'Radially symmetrical animals armed with stinging cnidocytes—microscopic harpoon capsules firing in nanoseconds. Alternate between sessile polyps and swimming medusae.',
                        children: [
                          {
                            id: 'acropora',
                            name: 'Staghorn Coral',
                            latin: 'Acropora cervicornis',
                            mya: 240,
                            rank: 'Genus',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Fast-growing stony coral that builds sprawling aragonite reef architecture powered by photosynthetic Symbiodinium algae inside its endoderm.'
                          },
                          {
                            id: 'aurelia-aurita',
                            name: 'Moon Jellyfish',
                            latin: 'Aurelia aurita',
                            mya: 200,
                            rank: 'Species',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Translucent cosmopolitan scyphozoan recognized by four horseshoe-shaped gonads and rhythmic bell pulsations driven by a diffuse nerve ring.'
                          },
                          {
                            id: 'physalia',
                            name: "Portuguese Man o' War",
                            latin: 'Physalia physalis',
                            mya: 150,
                            rank: 'Species',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Not a single jellyfish, but a floating colonial siphonophore uniting specialized zooids for buoyancy, stinging tentacles, digestion, and reproduction.'
                          },
                          {
                            id: 'turritopsis-dohrnii',
                            name: 'Immortal Jellyfish',
                            latin: 'Turritopsis dohrnii',
                            mya: 50,
                            rank: 'Species',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Tiny Mediterranean hydrozoan capable of biological immortality: when injured or starved, mature medusae transdifferentiate their cells backward into a juvenile polyp colony.'
                          }
                        ]
                      },
                      {
                        id: 'bilateria',
                        name: 'Bilateria',
                        latin: 'Bilateria',
                        mya: 610,
                        rank: 'Clade',
                        clade: 'invertebrata',
                        extinct: false,
                        note: 'Animals with head-to-tail polarity, mirror symmetry, and three embryonic germ layers—ectoderm, mesoderm, and endoderm—patterned by conserved Hox gene clusters.',
                        children: [
                          {
                            id: 'protostomia',
                            name: 'Protostomia',
                            latin: 'Protostomia',
                            mya: 590,
                            rank: 'Clade',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Bilaterians typically possessing a ventral nerve cord and splitting into two giant radiations: molting Ecdysozoa and trochophore-bearing Spiralia.',
                            children: [
                              {
                                id: 'ecdysozoa',
                                name: 'Ecdysozoa',
                                latin: 'Ecdysozoa',
                                mya: 570,
                                rank: 'Superphylum',
                                clade: 'invertebrata',
                                extinct: false,
                                note: 'Animals encased in an external cuticle that must be periodically shed (ecdysis) to grow. Encompasses nematodes, tardigrades, velvet worms, and the immense arthropod empire.',
                                children: [
                                  {
                                    id: 'tardigrada',
                                    name: 'Water Bear',
                                    latin: 'Tardigrada',
                                    mya: 530,
                                    rank: 'Phylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Eight-legged microscopic moss dwellers capable of entering cryptobiotic tun states that survive boiling, near-absolute zero, space vacuum, and intense radiation using unique disordered proteins and Dsup DNA shields.'
                                  },
                                  {
                                    id: 'nematoda',
                                    name: 'Nematodes',
                                    latin: 'Nematoda',
                                    mya: 530,
                                    rank: 'Phylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Unsegmented cylindrical roundworms representing the most numerically abundant animals in Earth’s soils and ocean sediments.',
                                    children: [
                                      {
                                        id: 'caenorhabditis-elegans',
                                        name: 'C. elegans',
                                        latin: 'Caenorhabditis elegans',
                                        mya: 80,
                                        rank: 'Species',
                                        clade: 'invertebrata',
                                        extinct: false,
                                        note: 'One-millimeter soil roundworm with an invariant 959 somatic cells (302 neurons) whose complete cell lineage and neural connectome were mapped to reveal apoptosis and RNA interference.'
                                      }
                                    ]
                                  },
                                  {
                                    id: 'arthropoda',
                                    name: 'Arthropoda',
                                    latin: 'Arthropoda',
                                    mya: 540,
                                    rank: 'Phylum',
                                    clade: 'arthropoda',
                                    extinct: false,
                                    note: 'Segmented animals with jointed appendages and chitinous exoskeletons, accounting for over 80% of all described animal species across marine, terrestrial, and aerial habitats.',
                                    children: [
                                      {
                                        id: 'trilobita',
                                        name: 'Trilobites',
                                        latin: 'Trilobita',
                                        mya: 521,
                                        rank: 'Class',
                                        clade: 'arthropoda',
                                        extinct: true,
                                        note: 'Iconic Paleozoic marine arthropods with three-lobed calcified carapaces and compound eyes built from calcite crystal lenses free of spherical aberration. Flourished for 270 million years until the Permian-Triassic extinction.'
                                      },
                                      {
                                        id: 'chelicerata',
                                        name: 'Chelicerata',
                                        latin: 'Chelicerata',
                                        mya: 510,
                                        rank: 'Subphylum',
                                        clade: 'arthropoda',
                                        extinct: false,
                                        note: 'Arthropods lacking antennae and bearing fang-like or pincer-like chelicerae in front of the mouth, uniting horseshoe crabs, sea spiders, scorpions, and spiders.',
                                        children: [
                                          {
                                            id: 'limulus-polyphemus',
                                            name: 'Horseshoe Crab',
                                            latin: 'Limulus polyphemus',
                                            mya: 445,
                                            rank: 'Species',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Ancient marine chelicerate circulating copper-based blue hemocyanin blood whose amebocytes clot instantaneously around bacterial endotoxins.'
                                          },
                                          {
                                            id: 'arachnida',
                                            name: 'Arachnids',
                                            latin: 'Arachnida',
                                            mya: 430,
                                            rank: 'Class',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Predominantly terrestrial eight-legged chelicerates breathing via book lungs or tracheae, spanning silk-spinning spiders, scorpions, and mites.',
                                            children: [
                                              {
                                                id: 'salticidae',
                                                name: 'Jumping Spider',
                                                latin: 'Portia fimbriata',
                                                mya: 50,
                                                rank: 'Family',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Daytime hunters boasting telephoto principal eyes with stacked color-sensitive retinas, enabling miniature brains to plan complex detours around prey.'
                                              },
                                              {
                                                id: 'pandinus-imperator',
                                                name: 'Emperor Scorpion',
                                                latin: 'Pandinus imperator',
                                                mya: 40,
                                                rank: 'Species',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Massive West African rainforest scorpion whose cuticle fluoresces bright cyan under ultraviolet light thanks to beta-carboline compounds.'
                                              }
                                            ]
                                          }
                                        ]
                                      },
                                      {
                                        id: 'myriapoda',
                                        name: 'Myriapods',
                                        latin: 'Myriapoda',
                                        mya: 425,
                                        rank: 'Subphylum',
                                        clade: 'arthropoda',
                                        extinct: false,
                                        note: 'Many-legged terrestrial arthropods—millipedes and centipedes—among the very first animals to leave permanent footprints on Silurian land.',
                                        children: [
                                          {
                                            id: 'arthropleura',
                                            name: 'Arthropleura',
                                            latin: 'Arthropleura armata',
                                            mya: 345,
                                            rank: 'Genus',
                                            clade: 'arthropoda',
                                            extinct: true,
                                            note: 'The largest known land invertebrate in Earth’s history: a Carboniferous millipede relative reaching 2.6 meters in length across oxygen-rich coal forests.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'crustacea',
                                        name: 'Crustaceans',
                                        latin: 'Crustacea',
                                        mya: 515,
                                        rank: 'Subphylum',
                                        clade: 'arthropoda',
                                        extinct: false,
                                        note: 'Primarily aquatic arthropods with two pairs of antennae and calcium-hardened carapaces, spanning krill, barnacles, crabs, and lobsters. Hexapods (insects) evolved from terrestrialized crustacean ancestors.',
                                        children: [
                                          {
                                            id: 'stomatopoda',
                                            name: 'Mantis Shrimp',
                                            latin: 'Odontodactylus scyllarus',
                                            mya: 190,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Reef stomatopod wielding spring-loaded dactyl clubs that accelerate like a .22 caliber bullet, boiling water into cavitation flashes, alongside 12–16 photoreceptor types.'
                                          },
                                          {
                                            id: 'macrocheira-kaempferi',
                                            name: 'Japanese Spider Crab',
                                            latin: 'Macrocheira kaempferi',
                                            mya: 30,
                                            rank: 'Species',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Deep-shelf Pacific crab holding the arthropod leg-span record at nearly 3.8 meters from claw tip to claw tip.'
                                          },
                                          {
                                            id: 'birgus-latro',
                                            name: 'Coconut Crab',
                                            latin: 'Birgus latro',
                                            mya: 15,
                                            rank: 'Species',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'The largest terrestrial arthropod alive today—a giant shell-less hermit crab that climbs palms and cracks coconuts with claws exerting over 3,000 newtons of force.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'insecta',
                                        name: 'Insects',
                                        latin: 'Insecta',
                                        mya: 410,
                                        rank: 'Class',
                                        clade: 'arthropoda',
                                        extinct: false,
                                        note: 'Six-legged terrestrial pancrustaceans and the first animals in history to evolve powered flight. Complete metamorphosis and angiosperm coevolution propelled insects past one million described species.',
                                        children: [
                                          {
                                            id: 'odonata',
                                            name: 'Dragonflies',
                                            latin: 'Odonata',
                                            mya: 325,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Ancient aerial predators with independently articulated pairs of wings achieving near-95% hunting interception success using predictive target-tracking neurons.',
                                            children: [
                                              {
                                                id: 'meganeura',
                                                name: 'Meganeura',
                                                latin: 'Meganeura monyi',
                                                mya: 300,
                                                rank: 'Genus',
                                                clade: 'arthropoda',
                                                extinct: true,
                                                note: 'Carboniferous griffinfly resembling a hawk-sized dragonfly with a 70-centimeter wingspan, made possible by hyperoxic 30–35% atmospheric oxygen.'
                                              }
                                            ]
                                          },
                                          {
                                            id: 'mantodea',
                                            name: 'Praying Mantis',
                                            latin: 'Mantis religiosa',
                                            mya: 145,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Ambush predators with swiveling triangular heads, raptorial forelegs, and the only known single midline ear on the thorax tuned to bat ultrasound.'
                                          },
                                          {
                                            id: 'coleoptera',
                                            name: 'Beetles',
                                            latin: 'Coleoptera',
                                            mya: 295,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'The most species-rich animal order on Earth (~400,000 described species), protected by hardened forewing elytra folded over delicate hindwings.',
                                            children: [
                                              {
                                                id: 'brachinus',
                                                name: 'Bombardier Beetle',
                                                latin: 'Brachinus',
                                                mya: 60,
                                                rank: 'Genus',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Ground beetles defending against predators by mixing hydroquinones and hydrogen peroxide inside an armored reaction chamber to pulse-spray boiling 100 °C benzoquinones.'
                                              }
                                            ]
                                          },
                                          {
                                            id: 'hymenoptera',
                                            name: 'Hymenoptera',
                                            latin: 'Hymenoptera',
                                            mya: 250,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Sawflies, wasps, bees, and ants featuring haplodiploid sex determination that repeatedly fostered complex eusocial superorganisms.',
                                            children: [
                                              {
                                                id: 'apis-mellifera',
                                                name: 'Western Honeybee',
                                                latin: 'Apis mellifera',
                                                mya: 30,
                                                rank: 'Species',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Eusocial pollinator whose workers communicate exact distance and solar azimuth of flower patches through symbolic figure-eight waggle dances inside dark hives.'
                                              },
                                              {
                                                id: 'atta',
                                                name: 'Leafcutter Ant',
                                                latin: 'Atta cephalotes',
                                                mya: 20,
                                                rank: 'Genus',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Neotropical agriculturalists that harvest fresh leaves not to eat, but to fertilize subterranean fungal gardens of Leucoagaricus cultivated for 50 million years.'
                                              }
                                            ]
                                          },
                                          {
                                            id: 'lepidoptera',
                                            name: 'Lepidoptera',
                                            latin: 'Lepidoptera',
                                            mya: 240,
                                            rank: 'Order',
                                            clade: 'arthropoda',
                                            extinct: false,
                                            note: 'Scale-winged butterflies and moths equipped with coiled suctorial proboscises evolved alongside nectar-bearing flowers.',
                                            children: [
                                              {
                                                id: 'danaus-plexippus',
                                                name: 'Monarch Butterfly',
                                                latin: 'Danaus plexippus',
                                                mya: 20,
                                                rank: 'Species',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Sequestering toxic milkweed cardenolides as caterpillars, its multi-generational super-generation navigates up to 4,000 km using an antennal circadian sun compass to overwinter in central Mexico.'
                                              },
                                              {
                                                id: 'attacus-atlas',
                                                name: 'Atlas Moth',
                                                latin: 'Attacus atlas',
                                                mya: 15,
                                                rank: 'Species',
                                                clade: 'arthropoda',
                                                extinct: false,
                                                note: 'Giant Southeast Asian saturniid moth boasting one of the largest wing surface areas of any lepidopteran, with wingtips sculpted to mimic cobra heads and adults lacking functional mouthparts.'
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              },
                              {
                                id: 'spiralia',
                                name: 'Spiralia',
                                latin: 'Spiralia',
                                mya: 575,
                                rank: 'Superphylum',
                                clade: 'invertebrata',
                                extinct: false,
                                note: 'Protostomes united by spiral embryonic cleavage, encompassing flatworms, segmented annelids, brachiopods, and the astonishingly plastic body plans of mollusks.',
                                children: [
                                  {
                                    id: 'platyhelminthes',
                                    name: 'Flatworms',
                                    latin: 'Platyhelminthes',
                                    mya: 540,
                                    rank: 'Phylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Acoelomate ribbon-like bilaterians lacking circulatory or respiratory organs. Planarians such as Schmidtea carry pluripotent neoblast stem cells enabling tiny fragments to regenerate a whole brain and body.'
                                  },
                                  {
                                    id: 'annelida',
                                    name: 'Annelids',
                                    latin: 'Annelida',
                                    mya: 530,
                                    rank: 'Phylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Segmented worms partitioned by fluid-filled coelomic septa that power peristaltic burrowing, swimming, and deep-sea chemosynthetic symbioses.',
                                    children: [
                                      {
                                        id: 'riftia-pachyptila',
                                        name: 'Giant Tube Worm',
                                        latin: 'Riftia pachyptila',
                                        mya: 100,
                                        rank: 'Species',
                                        clade: 'invertebrata',
                                        extinct: false,
                                        note: 'Gutless hydrothermal vent worm exceeding two meters in length, using crimson hemoglobin plumes to pipe hydrogen sulfide and oxygen to billions of sulfur-oxidizing bacteria inside its trophosome.'
                                      }
                                    ]
                                  },
                                  {
                                    id: 'mollusca',
                                    name: 'Mollusca',
                                    latin: 'Mollusca',
                                    mya: 540,
                                    rank: 'Phylum',
                                    clade: 'mollusca',
                                    extinct: false,
                                    note: 'The second-largest animal phylum, built around a muscular foot, visceral mass, and shell-secreting mantle that diversified into sedentary clams, grazing snails, and hyper-intelligent cephalopods.',
                                    children: [
                                      {
                                        id: 'bivalvia',
                                        name: 'Bivalves',
                                        latin: 'Bivalvia',
                                        mya: 520,
                                        rank: 'Class',
                                        clade: 'mollusca',
                                        extinct: false,
                                        note: 'Headless filter-feeding mollusks enclosed within hinged two-valved shells, including oysters, scallops, mussels, and colossal reef-dwelling clams.',
                                        children: [
                                          {
                                            id: 'tridacna-gigas',
                                            name: 'Giant Clam',
                                            latin: 'Tridacna gigas',
                                            mya: 25,
                                            rank: 'Species',
                                            clade: 'mollusca',
                                            extinct: false,
                                            note: 'The largest living bivalve, exceeding 200 kilograms by farming photosynthetic dinoflagellates inside iridescent mantle lobes engineered to scatter sunlight down into algal pillars.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'gastropoda',
                                        name: 'Gastropods',
                                        latin: 'Gastropoda',
                                        mya: 515,
                                        rank: 'Class',
                                        clade: 'mollusca',
                                        extinct: false,
                                        note: 'The only molluscan class to conquer land alongside marine and freshwater habitats, shaped by embryonic body torsion and a rasping radula ribbon.',
                                        children: [
                                          {
                                            id: 'conus-geographus',
                                            name: 'Cone Snail',
                                            latin: 'Conus geographus',
                                            mya: 55,
                                            rank: 'Species',
                                            clade: 'mollusca',
                                            extinct: false,
                                            note: 'Venomous marine snail firing disposable harpoon radulae loaded with hundreds of targeted conotoxin peptides—and even weaponized insulin—to paralyze reef fish instantly.'
                                          },
                                          {
                                            id: 'clione-limacina',
                                            name: 'Sea Angel',
                                            latin: 'Clione limacina',
                                            mya: 45,
                                            rank: 'Species',
                                            clade: 'mollusca',
                                            extinct: false,
                                            note: 'Shell-less polar pelagic pteropod snail whose foot transformed into rhythmic flapping wings to pursue and extract shelled sea butterflies with six hooked buccal cones.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'cephalopoda',
                                        name: 'Cephalopods',
                                        latin: 'Cephalopoda',
                                        mya: 500,
                                        rank: 'Class',
                                        clade: 'mollusca',
                                        extinct: false,
                                        note: 'Jet-propelled marine predators whose foot evolved into sucker-lined arms and tentacles. Possess the largest nervous systems among invertebrates and camera eyes evolved independently of vertebrates.',
                                        children: [
                                          {
                                            id: 'nautilus-pompilius',
                                            name: 'Nautilus',
                                            latin: 'Nautilus pompilius',
                                            mya: 480,
                                            rank: 'Species',
                                            clade: 'mollusca',
                                            extinct: false,
                                            note: 'Sole surviving externally shelled cephalopod lineage, regulating buoyancy across logarithmic chambers via an osmotic siphuncle while peering through lensless pinhole eyes.'
                                          },
                                          {
                                            id: 'ammonoidea',
                                            name: 'Ammonites',
                                            latin: 'Ammonoidea',
                                            mya: 410,
                                            rank: 'Subclass',
                                            clade: 'mollusca',
                                            extinct: true,
                                            note: 'Prolific coiled-shell marine cephalopods whose fractal suture lines strengthened shells against deep-water pressure until their sudden demise at the end-Cretaceous extinction.'
                                          },
                                          {
                                            id: 'coleoidea',
                                            name: 'Coleoids',
                                            latin: 'Coleoidea',
                                            mya: 330,
                                            rank: 'Subclass',
                                            clade: 'mollusca',
                                            extinct: false,
                                            note: 'Soft-bodied cephalopods—cuttlefish, squids, and octopuses—that internalized or lost the outer shell and expanded neural RNA editing to rewire brain proteins dynamically.',
                                            children: [
                                              {
                                                id: 'sepiida',
                                                name: 'Cuttlefish',
                                                latin: 'Sepia officinalis',
                                                mya: 70,
                                                rank: 'Order',
                                                clade: 'mollusca',
                                                extinct: false,
                                                note: 'Master of active camouflage flashing hypnotic wave patterns across millions of neurally controlled chromatophores while peering through W-shaped pupils.'
                                              },
                                              {
                                                id: 'octopoda',
                                                name: 'Octopuses',
                                                latin: 'Octopoda',
                                                mya: 155,
                                                rank: 'Order',
                                                clade: 'mollusca',
                                                extinct: false,
                                                note: 'Eight-armed problem solvers housing two-thirds of their 500 million neurons directly inside autonomous arm nerve cords rather than the central brain.',
                                                children: [
                                                  {
                                                    id: 'octopus-vulgaris',
                                                    name: 'Common Octopus',
                                                    latin: 'Octopus vulgaris',
                                                    mya: 25,
                                                    rank: 'Species',
                                                    clade: 'mollusca',
                                                    extinct: false,
                                                    note: 'Renowned tool-using cephalopod capable of opening screw-top jars, sculpting skin texture with dermal papillae, and learning by observation.'
                                                  },
                                                  {
                                                    id: 'thaumoctopus-mimicus',
                                                    name: 'Mimic Octopus',
                                                    latin: 'Thaumoctopus mimicus',
                                                    mya: 10,
                                                    rank: 'Species',
                                                    clade: 'mollusca',
                                                    extinct: false,
                                                    note: 'Indonesian mudflat octopus that dynamically reshapes its arms, posture, and banding to impersonate lionfish, flatfish, and venomous sea snakes depending on the threat.'
                                                  },
                                                  {
                                                    id: 'hapalochlaena',
                                                    name: 'Blue-ringed Octopus',
                                                    latin: 'Hapalochlaena lunulata',
                                                    mya: 15,
                                                    rank: 'Genus',
                                                    clade: 'mollusca',
                                                    extinct: false,
                                                    note: 'Golf-ball-sized Indo-Pacific octopus warning predators with iridescent blue warning rings powered by iridophores while harboring symbiotic bacteria that produce lethal tetrodotoxin.'
                                                  }
                                                ]
                                              },
                                              {
                                                id: 'architeuthis-dux',
                                                name: 'Giant Squid',
                                                latin: 'Architeuthis dux',
                                                mya: 50,
                                                rank: 'Species',
                                                clade: 'mollusca',
                                                extinct: false,
                                                note: 'Abyssal cephalopod reaching 13 meters and possessing dinner-plate-sized eyes—the largest in the animal kingdom—adapted to spot bioluminescent plumes of diving sperm whales.'
                                              },
                                              {
                                                id: 'vampyroteuthis-infernalis',
                                                name: 'Vampire Squid',
                                                latin: 'Vampyroteuthis infernalis',
                                                mya: 165,
                                                rank: 'Species',
                                                clade: 'mollusca',
                                                extinct: false,
                                                note: 'Neither true squid nor octopus, this oxygen-minimum-zone survivor deploys two retractile filaments to fish for sinking marine snow and ejects glowing bioluminescent mucus clouds.'
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            id: 'deuterostomia',
                            name: 'Deuterostomia',
                            latin: 'Deuterostomia',
                            mya: 580,
                            rank: 'Clade',
                            clade: 'invertebrata',
                            extinct: false,
                            note: 'Bilaterians defined ancestrally by radial cleavage and the embryonic blastopore forming the anus first, uniting spiny-skinned echinoderms, acorn worms, and all chordates.',
                            children: [
                              {
                                id: 'echinodermata',
                                name: 'Echinoderms',
                                latin: 'Echinodermata',
                                mya: 530,
                                rank: 'Phylum',
                                clade: 'invertebrata',
                                extinct: false,
                                note: 'Deuterostomes that evolved secondary five-fold pentaradial symmetry from bilaterally symmetrical larvae, moving via hydraulic tube feet powered by a water vascular system.',
                                children: [
                                  {
                                    id: 'asteroidea',
                                    name: 'Sea Stars',
                                    latin: 'Asteroidea',
                                    mya: 480,
                                    rank: 'Class',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Benthic predators that evert cardiac stomachs externally to digest mussels inside their own shells, recently shown genetically to represent a flattened "head-only" body plan.'
                                  },
                                  {
                                    id: 'echinoidea',
                                    name: 'Sea Urchins',
                                    latin: 'Echinoidea',
                                    mya: 460,
                                    rank: 'Class',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Spiny herbivores grazing kelp forests with a self-sharpening five-toothed calcitic jaw apparatus called Aristotle’s lantern.'
                                  }
                                ]
                              },
                              {
                                id: 'chordata',
                                name: 'Chordata',
                                latin: 'Chordata',
                                mya: 535,
                                rank: 'Phylum',
                                clade: 'invertebrata',
                                extinct: false,
                                note: 'Animals united by a flexible dorsal notochord, hollow dorsal nerve cord, pharyngeal slits, and post-anal tail at some stage of life.',
                                children: [
                                  {
                                    id: 'cephalochordata',
                                    name: 'Lancelets',
                                    latin: 'Branchiostoma lanceolatum',
                                    mya: 525,
                                    rank: 'Subphylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Fish-like filter-feeding invertebrates retaining all core chordate traits into adulthood without evolving a true braincase or jaws, preserving an unduplicated proto-vertebrate genome.'
                                  },
                                  {
                                    id: 'tunicata',
                                    name: 'Tunicates',
                                    latin: 'Tunicata',
                                    mya: 520,
                                    rank: 'Subphylum',
                                    clade: 'invertebrata',
                                    extinct: false,
                                    note: 'Surprising closest invertebrate sister group to vertebrates: swimming tadpole larvae boast a notochord and light-sensing ocellus before metamorphosing into sessile cellulose-wrapped sea squirts.'
                                  },
                                  {
                                    id: 'vertebrata',
                                    name: 'Vertebrates',
                                    latin: 'Vertebrata',
                                    mya: 515,
                                    rank: 'Subphylum',
                                    clade: 'vertebrata',
                                    extinct: false,
                                    note: 'Chordates possessing a protective cranium, neural-crest-derived sensory organs, camera eyes, and two ancestral rounds of whole-genome duplication that sparked structural innovation.',
                                    children: [
                                      {
                                        id: 'agnatha',
                                        name: 'Jawless Fish',
                                        latin: 'Cyclostomata',
                                        mya: 500,
                                        rank: 'Superclass',
                                        clade: 'vertebrata',
                                        extinct: false,
                                        note: 'Surviving cyclostome vertebrates lacking hinged jaws and paired fins, possessing an adaptive immune system built from variable lymphocyte receptors rather than immunoglobulins.',
                                        children: [
                                          {
                                            id: 'petromyzon',
                                            name: 'Lamprey',
                                            latin: 'Petromyzon marinus',
                                            mya: 360,
                                            rank: 'Genus',
                                            clade: 'vertebrata',
                                            extinct: false,
                                            note: 'Eel-like vertebrate sporting cartilaginous vertebral arcualia and a toothed oral funnel disc for latching onto host fish after spending years as a filter-feeding ammocoete larva.'
                                          },
                                          {
                                            id: 'myxini',
                                            name: 'Hagfish',
                                            latin: 'Myxini',
                                            mya: 330,
                                            rank: 'Class',
                                            clade: 'vertebrata',
                                            extinct: false,
                                            note: 'Deep-sea benthic scavengers lacking true vertebrae but armed with a skull and defensive glands that instantaneously expand seawater into liters of fibrous anti-predator slime.'
                                          }
                                        ]
                                      },
                                      {
                                        id: 'gnathostomata',
                                        name: 'Jawed Vertebrates',
                                        latin: 'Gnathostomata',
                                        mya: 450,
                                        rank: 'Infraphylum',
                                        clade: 'vertebrata',
                                        extinct: false,
                                        note: 'Vertebrates that remodeled anterior pharyngeal gill arches into hinged jaws and paired appendages, unlocking active predation across oceans and continents.',
                                        children: [
                                          {
                                            id: 'chondrichthyes',
                                            name: 'Cartilaginous Fish',
                                            latin: 'Chondrichthyes',
                                            mya: 425,
                                            rank: 'Class',
                                            clade: 'vertebrata',
                                            extinct: false,
                                            note: 'Sharks, rays, and chimaeras reinforced with prismatically calcified cartilage skeletons, placoid dermal denticles, and electroreceptive ampullae of Lorenzini.',
                                            children: [
                                              {
                                                id: 'carcharodon-carcharias',
                                                name: 'Great White Shark',
                                                latin: 'Carcharodon carcharias',
                                                mya: 16,
                                                rank: 'Species',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'Regional endotherm maintaining elevated swimming muscle and eye temperatures via countercurrent heat exchangers, enabling explosive breaches on pinniped prey.'
                                              },
                                              {
                                                id: 'rhincodon-typus',
                                                name: 'Whale Shark',
                                                latin: 'Rhincodon typus',
                                                mya: 25,
                                                rank: 'Species',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'The largest living fish on Earth, exceeding 18 meters while harmlessly cross-flow filtering plankton and fish spawn through spongy gill pads.'
                                              },
                                              {
                                                id: 'otodus-megalodon',
                                                name: 'Megalodon',
                                                latin: 'Otodus megalodon',
                                                mya: 23,
                                                rank: 'Species',
                                                clade: 'vertebrata',
                                                extinct: true,
                                                note: 'Apex Miocene-Pliocene megatooth shark reaching 15–20 meters with serrated 18-centimeter teeth and the highest bite force ever estimated for a vertebrate.'
                                              },
                                              {
                                                id: 'mobula-birostris',
                                                name: 'Giant Manta Ray',
                                                latin: 'Mobula birostris',
                                                mya: 15,
                                                rank: 'Species',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'Pelagic planktivorous ray sporting the highest brain-to-body ratio of any fish and sweeping wing-like pectoral fins spanning up to seven meters.'
                                              },
                                              {
                                                id: 'sphyrna',
                                                name: 'Hammerhead Shark',
                                                latin: 'Sphyrna mokarran',
                                                mya: 20,
                                                rank: 'Genus',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'Sharks bearing a broad lateral cephalofoil that delivers 360-degree binocular vision and widens their electrosensory sweep for buried stingrays.'
                                              }
                                            ]
                                          },
                                          {
                                            id: 'osteichthyes',
                                            name: 'Bony Vertebrates',
                                            latin: 'Osteichthyes',
                                            mya: 425,
                                            rank: 'Clade',
                                            clade: 'vertebrata',
                                            extinct: false,
                                            note: 'Vertebrates with endochondral ossified bone and an ancestral gas-filled lung or swim bladder, splitting into ray-finned fishes and lobe-finned vertebrates.',
                                            children: [
                                              {
                                                id: 'actinopterygii',
                                                name: 'Ray-finned Fish',
                                                latin: 'Actinopterygii',
                                                mya: 415,
                                                rank: 'Class',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'The dominant aquatic vertebrates (>34,000 species), propelled by thin web-like fins supported by bony lepidotrichia rays rather than muscular lobes.',
                                                children: [
                                                  {
                                                    id: 'hippocampus',
                                                    name: 'Seahorse',
                                                    latin: 'Hippocampus kuda',
                                                    mya: 25,
                                                    rank: 'Genus',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Armored upright teleost lacking pelvic fins and a stomach, famous for male pregnancy inside a specialized vascularized brood pouch.'
                                                  },
                                                  {
                                                    id: 'thunnus-thynnus',
                                                    name: 'Bluefin Tuna',
                                                    latin: 'Thunnus thynnus',
                                                    mya: 15,
                                                    rank: 'Species',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Teardrop-bodied transoceanic sprinter burning warm, elevated-temperature red muscle to cruise continuously across entire ocean basins at high speeds.'
                                                  },
                                                  {
                                                    id: 'electrophorus',
                                                    name: 'Electric Eel',
                                                    latin: 'Electrophorus voltai',
                                                    mya: 10,
                                                    rank: 'Species',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Amazonian knifefish whose modified muscle electrocytes fire in series like biological batteries to discharge up to 860 volts, remotely hijacking prey nerves.'
                                                  },
                                                  {
                                                    id: 'ceratioidei',
                                                    name: 'Deep-sea Anglerfish',
                                                    latin: 'Ceratioidei',
                                                    mya: 80,
                                                    rank: 'Suborder',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Bathypelagic ambush predators dangling a bioluminescent esca filled with symbiotic bacteria, alongside extreme sexual dimorphism where tiny males fuse permanently into females.'
                                                  },
                                                  {
                                                    id: 'periophthalmus',
                                                    name: 'Mudskipper',
                                                    latin: 'Periophthalmus barbarus',
                                                    mya: 20,
                                                    rank: 'Genus',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Amphibious mangrove goby that walks across tidal mudflats on muscular pectoral fin bases while breathing through damp skin and water-filled gill chambers.'
                                                  }
                                                ]
                                              },
                                              {
                                                id: 'sarcopterygii',
                                                name: 'Lobe-finned Vertebrates',
                                                latin: 'Sarcopterygii',
                                                mya: 418,
                                                rank: 'Clade',
                                                clade: 'vertebrata',
                                                extinct: false,
                                                note: 'Bony vertebrates whose paired fins grow on fleshy, muscular lobes supported by a single basal bone—the anatomical precursor to the tetrapod humerus and femur.',
                                                children: [
                                                  {
                                                    id: 'latimeria',
                                                    name: 'Coelacanth',
                                                    latin: 'Latimeria chalumnae',
                                                    mya: 400,
                                                    rank: 'Genus',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Deep-reef lobe-finned fish famously rediscovered alive off South Africa in 1938 after a 66-million-year gap in the fossil record, retaining a hinged intracranial joint and fat-filled vestigial lung.'
                                                  },
                                                  {
                                                    id: 'dipnoi',
                                                    name: 'Lungfish',
                                                    latin: 'Neoceratodus forsteri',
                                                    mya: 395,
                                                    rank: 'Subclass',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'The closest living fish relatives to all four-limbed land vertebrates, breathing atmospheric air with true vascularized lungs and carrying enormous genomes over 14 times the size of humanity’s.'
                                                  },
                                                  {
                                                    id: 'tiktaalik',
                                                    name: 'Tiktaalik',
                                                    latin: 'Tiktaalik roseae',
                                                    mya: 375,
                                                    rank: 'Species',
                                                    clade: 'vertebrata',
                                                    extinct: true,
                                                    note: 'Iconic Late Devonian stem-tetrapod "fishapod" from Ellesmere Island combining fish scales and fin rays with a mobile crocodile-like neck, sturdy ribs, and weight-bearing wrist joints.'
                                                  },
                                                  {
                                                    id: 'tetrapoda',
                                                    name: 'Tetrapods',
                                                    latin: 'Tetrapoda',
                                                    mya: 365,
                                                    rank: 'Superclass',
                                                    clade: 'vertebrata',
                                                    extinct: false,
                                                    note: 'Four-limbed vertebrates with digits, weight-bearing pelvic girdles, and middle-ear stapes adapted for hearing airborne sound after emerging onto Devonian floodplains.',
                                                    children: [
                                                      {
                                                        id: 'amphibia',
                                                        name: 'Amphibians',
                                                        latin: 'Amphibia',
                                                        mya: 340,
                                                        rank: 'Class',
                                                        clade: 'vertebrata',
                                                        extinct: false,
                                                        note: 'Thin-skinned tetrapods breathing across moist vascular skin and lungs while laying shell-less eggs tied to freshwater or damp microhabitats.',
                                                        children: [
                                                          {
                                                            id: 'eryops',
                                                            name: 'Eryops',
                                                            latin: 'Eryops megacephalus',
                                                            mya: 295,
                                                            rank: 'Species',
                                                            clade: 'vertebrata',
                                                            extinct: true,
                                                            note: 'Heavy-set two-meter Permian temnospondyl amphibian armed with broad jaws and thick interlocking vertebral arches adapted to terrestrial life.'
                                                          },
                                                          {
                                                            id: 'ambystoma-mexicanum',
                                                            name: 'Axolotl',
                                                            latin: 'Ambystoma mexicanum',
                                                            mya: 10,
                                                            rank: 'Species',
                                                            clade: 'vertebrata',
                                                            extinct: false,
                                                            note: 'Neotenic salamander from Lake Xochimilco that retains feathery external gills into adulthood and effortlessly regenerates entire limbs, spinal cords, heart muscle, and brain regions.'
                                                          },
                                                          {
                                                            id: 'dendrobates',
                                                            name: 'Poison Dart Frog',
                                                            latin: 'Dendrobates tinctorius',
                                                            mya: 35,
                                                            rank: 'Genus',
                                                            clade: 'vertebrata',
                                                            extinct: false,
                                                            note: 'Aposematically colored Neotropical frog that sequesters potent alkaloid toxins directly from consumed ants and mites, carrying tadpoles piggyback to canopy bromeliads.'
                                                          },
                                                          {
                                                            id: 'andrias-japonicus',
                                                            name: 'Japanese Giant Salamander',
                                                            latin: 'Andrias japonicus',
                                                            mya: 25,
                                                            rank: 'Species',
                                                            clade: 'vertebrata',
                                                            extinct: false,
                                                            note: 'Cryptic cold-stream amphibian growing up to 1.5 meters and relying purely on cutaneous respiration across richly folded skin.'
                                                          }
                                                        ]
                                                      },
                                                      {
                                                        id: 'amniota',
                                                        name: 'Amniotes',
                                                        latin: 'Amniota',
                                                        mya: 320,
                                                        rank: 'Clade',
                                                        clade: 'vertebrata',
                                                        extinct: false,
                                                        note: 'Tetrapods freed from aquatic spawning by the amniotic egg’s waterproof membranes and keratinized skin, splitting immediately into Sauropsida (reptiles & birds) and Synapsida (mammals).',
                                                        children: [
                                                          {
                                                            id: 'sauropsida',
                                                            name: 'Sauropsida',
                                                            latin: 'Sauropsida',
                                                            mya: 315,
                                                            rank: 'Clade',
                                                            clade: 'sauropsida',
                                                            extinct: false,
                                                            note: 'Reptiles and birds united by beta-keratin scales or feathers and uric-acid water conservation. Dominated Mesozoic lands, seas, and skies.',
                                                            children: [
                                                              {
                                                                id: 'testudines',
                                                                name: 'Turtles',
                                                                latin: 'Testudines',
                                                                mya: 230,
                                                                rank: 'Order',
                                                                clade: 'sauropsida',
                                                                extinct: false,
                                                                note: 'Armored reptiles whose broadened ribs and vertebrae fused into an external carapace, pulling the shoulder blades uniquely inside the ribcage.',
                                                                children: [
                                                                  {
                                                                    id: 'dermochelys-coriacea',
                                                                    name: 'Leatherback Sea Turtle',
                                                                    latin: 'Dermochelys coriacea',
                                                                    mya: 25,
                                                                    rank: 'Species',
                                                                    clade: 'sauropsida',
                                                                    extinct: false,
                                                                    note: 'The largest living turtle, diving over 1,200 meters for pelagic jellyfish while keeping its core warm in subpolar waters using insulating oil-rich tissues.'
                                                                  }
                                                                ]
                                                              },
                                                              {
                                                                id: 'lepidosauria',
                                                                name: 'Lepidosaurs',
                                                                latin: 'Lepidosauria',
                                                                mya: 250,
                                                                rank: 'Superorder',
                                                                clade: 'sauropsida',
                                                                extinct: false,
                                                                note: 'Scaly reptiles possessing transverse cloacal slits and shedding their outer skin periodically, comprising the tuatara, lizards, snakes, and extinct marine mosasaurs.',
                                                                children: [
                                                                  {
                                                                    id: 'sphenodon-punctatus',
                                                                    name: 'Tuatara',
                                                                    latin: 'Sphenodon punctatus',
                                                                    mya: 240,
                                                                    rank: 'Species',
                                                                    clade: 'sauropsida',
                                                                    extinct: false,
                                                                    note: 'Sole survivor of Rhynchocephalia endemic to New Zealand islands, retaining a light-sensitive parietal "third eye" beneath forehead scales and living beyond a century.'
                                                                  },
                                                                  {
                                                                    id: 'squamata',
                                                                    name: 'Squamates',
                                                                    latin: 'Squamata',
                                                                    mya: 200,
                                                                    rank: 'Order',
                                                                    clade: 'sauropsida',
                                                                    extinct: false,
                                                                    note: 'Lizards and snakes featuring kinetic skulls with mobile quadrate bones that enable wide gape angles and specialized venom delivery.',
                                                                    children: [
                                                                      {
                                                                        id: 'varanus-komodoensis',
                                                                        name: 'Komodo Dragon',
                                                                        latin: 'Varanus komodoensis',
                                                                        mya: 4,
                                                                        rank: 'Species',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'The world’s heaviest lizard, up to three meters long, combining iron-coated serrated teeth, anticoagulant venom glands, and occasional parthenogenesis.'
                                                                      },
                                                                      {
                                                                        id: 'chamaeleonidae',
                                                                        name: 'Chameleon',
                                                                        latin: 'Chamaeleo calyptratus',
                                                                        mya: 60,
                                                                        rank: 'Family',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'Arboreal lizards deploying independently rotating turret eyes, prehensile tails, ballistic elastic-recoil tongues, and nanocrystal skin lattices for rapid color shifts.'
                                                                      },
                                                                      {
                                                                        id: 'ophiophagus-hannah',
                                                                        name: 'King Cobra',
                                                                        latin: 'Ophiophagus hannah',
                                                                        mya: 20,
                                                                        rank: 'Species',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'The longest venomous snake on Earth, preying primarily on other snakes and uniquely constructing leaf-litter nests that mothers guard.'
                                                                      },
                                                                      {
                                                                        id: 'mosasaurus',
                                                                        name: 'Mosasaur',
                                                                        latin: 'Mosasaurus hoffmannii',
                                                                        mya: 82,
                                                                        rank: 'Genus',
                                                                        clade: 'sauropsida',
                                                                        extinct: true,
                                                                        note: 'Colossal Late Cretaceous marine squamates reaching 15 meters with flipper-modified limbs, double-hinged jaws, and crescentic tail flukes ruling epicontinental seas.'
                                                                      }
                                                                    ]
                                                                  }
                                                                ]
                                                              },
                                                              {
                                                                id: 'archosauria',
                                                                name: 'Archosaurs',
                                                                latin: 'Archosauria',
                                                                mya: 250,
                                                                rank: 'Clade',
                                                                clade: 'sauropsida',
                                                                extinct: false,
                                                                note: 'The ruling reptiles sharing socketed teeth, antorbital skull fenestrae, four-chambered hearts, and unidirectional airflow lungs, giving rise to crocodylians, pterosaurs, and dinosaurs.',
                                                                children: [
                                                                  {
                                                                    id: 'crocodylia',
                                                                    name: 'Crocodylians',
                                                                    latin: 'Crocodylia',
                                                                    mya: 95,
                                                                    rank: 'Order',
                                                                    clade: 'sauropsida',
                                                                    extinct: false,
                                                                    note: 'Semi-aquatic armored archosaurs sporting bony secondary palates, pressure-sensitive integumentary organs around their jaws, and devoted parental care.',
                                                                    children: [
                                                                      {
                                                                        id: 'crocodylus-porosus',
                                                                        name: 'Saltwater Crocodile',
                                                                        latin: 'Crocodylus porosus',
                                                                        mya: 12,
                                                                        rank: 'Species',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'The largest living reptile, swimming across open tropical ocean currents via lingual salt glands and delivering one of the strongest measured bite forces today.'
                                                                      },
                                                                      {
                                                                        id: 'gavialis-gangeticus',
                                                                        name: 'Gharial',
                                                                        latin: 'Gavialis gangeticus',
                                                                        mya: 18,
                                                                        rank: 'Species',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'Critically endangered Indian riverine crocodylian whose razor-thin, needle-toothed snout slashes laterally with minimal water drag to snag fast-swimming fish.'
                                                                      }
                                                                    ]
                                                                  },
                                                                  {
                                                                    id: 'pterosauria',
                                                                    name: 'Pterosaurs',
                                                                    latin: 'Pterosauria',
                                                                    mya: 228,
                                                                    rank: 'Order',
                                                                    clade: 'sauropsida',
                                                                    extinct: true,
                                                                    note: 'The first vertebrates to achieve powered flight, stretching a fiber-reinforced wing membrane from an enormously elongated fourth finger and insulating their bodies with pycnofibers.',
                                                                    children: [
                                                                      {
                                                                        id: 'quetzalcoatlus',
                                                                        name: 'Quetzalcoatlus',
                                                                        latin: 'Quetzalcoatlus northropi',
                                                                        mya: 68,
                                                                        rank: 'Species',
                                                                        clade: 'sauropsida',
                                                                        extinct: true,
                                                                        note: 'Giraffe-tall azhdarchid pterosaur boasting a 10–11 meter wingspan—the largest flying animal ever known—vaulting skyward on powerful forelimbs before soaring across Late Cretaceous North America.'
                                                                      }
                                                                    ]
                                                                  },
                                                                  {
                                                                    id: 'dinosauria',
                                                                    name: 'Dinosaurs',
                                                                    latin: 'Dinosauria',
                                                                    mya: 235,
                                                                    rank: 'Clade',
                                                                    clade: 'sauropsida',
                                                                    extinct: false,
                                                                    note: 'Upright-postured archosaurs with perforated hip sockets and fast growth rates. Non-avian dinosaurs perished 66 million years ago, while avian dinosaurs—birds—thrive as over 11,000 species today.',
                                                                    children: [
                                                                      {
                                                                        id: 'ornithischia',
                                                                        name: 'Ornithischians',
                                                                        latin: 'Ornithischia',
                                                                        mya: 200,
                                                                        rank: 'Order',
                                                                        clade: 'sauropsida',
                                                                        extinct: true,
                                                                        note: 'Bird-hipped herbivorous dinosaurs armed with predentary beaks, grinding cheek teeth, and elaborate shields, horns, or dorsal plates.',
                                                                        children: [
                                                                          {
                                                                            id: 'stegosaurus',
                                                                            name: 'Stegosaurus',
                                                                            latin: 'Stegosaurus stenops',
                                                                            mya: 155,
                                                                            rank: 'Genus',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Late Jurassic thyreophoran armored with staggered vascularized back plates and a four-spiked tail thagomizer used against allosaurs.'
                                                                          },
                                                                          {
                                                                            id: 'triceratops',
                                                                            name: 'Triceratops',
                                                                            latin: 'Triceratops horridus',
                                                                            mya: 68,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Massively horned Maastrichtian ceratopsid sporting a solid bony neck frill and shearing tooth batteries that sheared tough fibrous Cretaceous flora.'
                                                                          },
                                                                          {
                                                                            id: 'ankylosaurus',
                                                                            name: 'Ankylosaurus',
                                                                            latin: 'Ankylosaurus magniventris',
                                                                            mya: 68,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Living tank encased in fused osteoderm armor plates—even over its eyelids—and wielding a heavy fused tail club capable of shattering theropod shinbones.'
                                                                          }
                                                                        ]
                                                                      },
                                                                      {
                                                                        id: 'sauropodomorpha',
                                                                        name: 'Sauropods',
                                                                        latin: 'Sauropodomorpha',
                                                                        mya: 225,
                                                                        rank: 'Clade',
                                                                        clade: 'sauropsida',
                                                                        extinct: true,
                                                                        note: 'Long-necked herbivorous dinosaurs that achieved the largest body sizes of any terrestrial animals ever, lightened by pneumatic air-sac vertebrae.',
                                                                        children: [
                                                                          {
                                                                            id: 'diplodocus',
                                                                            name: 'Diplodocus',
                                                                            latin: 'Diplodocus carnegii',
                                                                            mya: 154,
                                                                            rank: 'Genus',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Slender 25-meter Morrison Formation sauropod counterbalancing an ultra-long horizontal neck with a whip-like tail and comb-like teeth for stripping ferns.'
                                                                          }
                                                                        ]
                                                                      },
                                                                      {
                                                                        id: 'theropoda',
                                                                        name: 'Theropods',
                                                                        latin: 'Theropoda',
                                                                        mya: 230,
                                                                        rank: 'Clade',
                                                                        clade: 'sauropsida',
                                                                        extinct: false,
                                                                        note: 'Hollow-boned, three-toed bipedal dinosaurs spanning colossal predators, feathered runners, and all living birds.',
                                                                        children: [
                                                                          {
                                                                            id: 'spinosaurus',
                                                                            name: 'Spinosaurus',
                                                                            latin: 'Spinosaurus aegyptiacus',
                                                                            mya: 99,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Mid-Cretaceous North African giant bearing a 1.6-meter dorsal neural-spine sail, conical fish-catching teeth, dense aquatic bones, and a paddle-shaped tail.'
                                                                          },
                                                                          {
                                                                            id: 'tyrannosaurus-rex',
                                                                            name: 'Tyrannosaurus rex',
                                                                            latin: 'Tyrannosaurus rex',
                                                                            mya: 68,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Twelve-meter Late Cretaceous apex predator combining forward-facing binocular vision, acute olfaction, and banana-sized bone-crushing teeth delivering over 35,000 newtons of bite force.'
                                                                          },
                                                                          {
                                                                            id: 'velociraptor',
                                                                            name: 'Velociraptor',
                                                                            latin: 'Velociraptor mongoliensis',
                                                                            mya: 75,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Turkey-sized Mongolian dromaeosaurid bearing quill knobs on its forearm bones for true aerodynamic feathers alongside a hyperextendible sickle toe claw.'
                                                                          },
                                                                          {
                                                                            id: 'archaeopteryx',
                                                                            name: 'Archaeopteryx',
                                                                            latin: 'Archaeopteryx lithographica',
                                                                            mya: 150,
                                                                            rank: 'Species',
                                                                            clade: 'sauropsida',
                                                                            extinct: true,
                                                                            note: 'Iconic Solnhofen limestone transitional fossil uniting asymmetrical avian flight feathers and a wishbone with reptilian teeth, clawed fingers, and a long bony tail.'
                                                                          },
                                                                          {
                                                                            id: 'aves',
                                                                            name: 'Birds',
                                                                            latin: 'Aves',
                                                                            mya: 75,
                                                                            rank: 'Class',
                                                                            clade: 'sauropsida',
                                                                            extinct: false,
                                                                            note: 'Toothless, beaked flying theropod survivors of the Chicxulub impact, sustained by high metabolic rates, flow-through air sacs, and densely packed forebrains.',
                                                                            children: [
                                                                              {
                                                                                id: 'palaeognathae',
                                                                                name: 'Ratites',
                                                                                latin: 'Palaeognathae',
                                                                                mya: 65,
                                                                                rank: 'Infraclass',
                                                                                clade: 'sauropsida',
                                                                                extinct: false,
                                                                                note: 'Basal avian clade retaining a distinct ancestral palate and repeatedly losing flight independently across Southern Hemisphere continents.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'struthio-camelus',
                                                                                    name: 'Common Ostrich',
                                                                                    latin: 'Struthio camelus',
                                                                                    mya: 20,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'The largest and fastest-running living bird, striding up to 70 km/h on uniquely two-toed feet and laying the largest single animal cell—a 1.4-kilogram egg.'
                                                                                  },
                                                                                  {
                                                                                    id: 'apteryx',
                                                                                    name: 'Kiwi',
                                                                                    latin: 'Apteryx australis',
                                                                                    mya: 30,
                                                                                    rank: 'Genus',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Nocturnal flightless New Zealand ratite acting like a burrow-dwelling mammal, probing leaf litter with nostrils placed uniquely at the tip of its bill.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'aequornithes',
                                                                                name: 'Pelagic Waterbirds',
                                                                                latin: 'Austrodyptornithes',
                                                                                mya: 60,
                                                                                rank: 'Clade',
                                                                                clade: 'sauropsida',
                                                                                extinct: false,
                                                                                note: 'Ocean-going avian clade linking dynamic soaring tubenoses with wing-propelled diving penguins.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'aptenodytes-forsteri',
                                                                                    name: 'Emperor Penguin',
                                                                                    latin: 'Aptenodytes forsteri',
                                                                                    mya: 20,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Deep-diving Antarctic penguin enduring –40 °C winter blizzards in rotating social huddles while fasting males incubate single eggs atop their feet for two months.'
                                                                                  },
                                                                                  {
                                                                                    id: 'diomedea-exulans',
                                                                                    name: 'Wandering Albatross',
                                                                                    latin: 'Diomedea exulans',
                                                                                    mya: 15,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Possessor of the longest wingspan of any living bird (3.5 meters), locking shoulder tendons to dynamically soar thousands of miles across Southern Ocean gales with minimal wingbeats.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'trochilidae',
                                                                                name: 'Hummingbirds',
                                                                                latin: 'Trochilidae',
                                                                                mya: 42,
                                                                                rank: 'Family',
                                                                                clade: 'sauropsida',
                                                                                extinct: false,
                                                                                note: 'New World nectar specialists flapping figure-eight wings up to 80 times per second to hover and fly backward, entering nightly energy-saving torpor.'
                                                                              },
                                                                              {
                                                                                id: 'afroaves',
                                                                                name: 'Raptors & Owls',
                                                                                latin: 'Afroaves',
                                                                                mya: 58,
                                                                                rank: 'Clade',
                                                                                clade: 'sauropsida',
                                                                                extinct: false,
                                                                                note: 'Predatory landbirds including diurnal eagles and nocturnal owls, armed with hooked beaks, acute stereopsis, and raptorial talons.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'haliaeetus-leucocephalus',
                                                                                    name: 'Bald Eagle',
                                                                                    latin: 'Haliaeetus leucocephalus',
                                                                                    mya: 5,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'North American sea eagle sporting dual-fovea eyesight four times sharper than human vision and soaring on thermal updrafts to snatch fish.'
                                                                                  },
                                                                                  {
                                                                                    id: 'tyto-alba',
                                                                                    name: 'Barn Owl',
                                                                                    latin: 'Tyto alba',
                                                                                    mya: 15,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Nocturnal hunter utilizing serrated wing leading edges for silent flight, a parabolic facial disc, and asymmetrically offset ears to pinpoint prey in total darkness.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'australaves',
                                                                                name: 'Australaves',
                                                                                latin: 'Australaves',
                                                                                mya: 58,
                                                                                rank: 'Clade',
                                                                                clade: 'sauropsida',
                                                                                extinct: false,
                                                                                note: 'The avian crown radiation uniting falcons, parrots, and perching songbirds, marked by exceptional neuronal packing density and vocal learning.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'falco-peregrinus',
                                                                                    name: 'Peregrine Falcon',
                                                                                    latin: 'Falco peregrinus',
                                                                                    mya: 8,
                                                                                    rank: 'Species',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'The fastest animal on Earth, diving in aerodynamic hunting stoops exceeding 320 km/h while breathing smoothly through baffled nostrils.'
                                                                                  },
                                                                                  {
                                                                                    id: 'psittaciformes',
                                                                                    name: 'Parrots',
                                                                                    latin: 'Psittaciformes',
                                                                                    mya: 50,
                                                                                    rank: 'Order',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Zygodactyl-footed, hook-billed vocal learners matching great apes in forebrain neuron counts and complex problem solving.',
                                                                                    children: [
                                                                                      {
                                                                                        id: 'strigops-habroptila',
                                                                                        name: 'Kakapo',
                                                                                        latin: 'Strigops habroptila',
                                                                                        mya: 25,
                                                                                        rank: 'Species',
                                                                                        clade: 'sauropsida',
                                                                                        extinct: false,
                                                                                        note: 'The world’s only flightless nocturnal parrot, native to New Zealand, emitting low-frequency booming calls from excavated lek bowls and living up to 90 years.'
                                                                                      },
                                                                                      {
                                                                                        id: 'psittacus-erithacus',
                                                                                        name: 'African Grey Parrot',
                                                                                        latin: 'Psittacus erithacus',
                                                                                        mya: 10,
                                                                                        rank: 'Species',
                                                                                        clade: 'sauropsida',
                                                                                        extinct: false,
                                                                                        note: 'Renowned avian linguist capable of referential labeling, zero-concept understanding, and cooperative task reasoning.'
                                                                                      }
                                                                                    ]
                                                                                  },
                                                                                  {
                                                                                    id: 'passeriformes',
                                                                                    name: 'Songbirds & Corvids',
                                                                                    latin: 'Passeriformes',
                                                                                    mya: 50,
                                                                                    rank: 'Order',
                                                                                    clade: 'sauropsida',
                                                                                    extinct: false,
                                                                                    note: 'Over half of all living bird species, anchored by perching toes and sophisticated syrinx vocal muscles.',
                                                                                    children: [
                                                                                      {
                                                                                        id: 'corvus-moneduloides',
                                                                                        name: 'New Caledonian Crow',
                                                                                        latin: 'Corvus moneduloides',
                                                                                        mya: 3,
                                                                                        rank: 'Species',
                                                                                        clade: 'sauropsida',
                                                                                        extinct: false,
                                                                                        note: 'Master avian toolmaker that shapes hooked Pandanus leaf probes and bends wire hooks to extract wood-boring beetle larvae, passing designs culturally across generations.'
                                                                                      },
                                                                                      {
                                                                                        id: 'corvus-corax',
                                                                                        name: 'Common Raven',
                                                                                        latin: 'Corvus corax',
                                                                                        mya: 5,
                                                                                        rank: 'Species',
                                                                                        clade: 'sauropsida',
                                                                                        extinct: false,
                                                                                        note: 'Holarctic corvid capable of future planning, episodic barter, pointing gestures, and coordinating foraging with wild wolves.'
                                                                                      },
                                                                                      {
                                                                                        id: 'menura-novaehollandiae',
                                                                                        name: 'Superb Lyrebird',
                                                                                        latin: 'Menura novaehollandiae',
                                                                                        mya: 20,
                                                                                        rank: 'Species',
                                                                                        clade: 'sauropsida',
                                                                                        extinct: false,
                                                                                        note: 'Australian forest oscine whose complex syrinx reproduces over twenty other bird calls, kookaburra choruses, and even mechanical camera shutters with uncanny acoustic fidelity.'
                                                                                      }
                                                                                    ]
                                                                                  }
                                                                                ]
                                                                              }
                                                                            ]
                                                                          }
                                                                        ]
                                                                      }
                                                                    ]
                                                                  }
                                                                ]
                                                              }
                                                            ]
                                                          },
                                                          {
                                                            id: 'synapsida',
                                                            name: 'Synapsida',
                                                            latin: 'Synapsida',
                                                            mya: 315,
                                                            rank: 'Clade',
                                                            clade: 'mammalia',
                                                            extinct: false,
                                                            note: 'Amniotes defined by a single lower temporal skull opening behind each eye, gradually transforming Permian sail-backed predators into warm-blooded, furred mammals.',
                                                            children: [
                                                              {
                                                                id: 'dimetrodon',
                                                                name: 'Dimetrodon',
                                                                latin: 'Dimetrodon grandis',
                                                                mya: 295,
                                                                rank: 'Genus',
                                                                clade: 'mammalia',
                                                                extinct: true,
                                                                note: 'Early Permian apex non-mammalian synapsid—closer to humans than to dinosaurs—whose towering neural-spine dorsal sail likely served both thermoregulation and display.'
                                                              },
                                                              {
                                                                id: 'mammalia',
                                                                name: 'Mammals',
                                                                latin: 'Mammalia',
                                                                mya: 210,
                                                                rank: 'Class',
                                                                clade: 'mammalia',
                                                                extinct: false,
                                                                note: 'Endothermic synapsids nourishing young with milk from mammary glands and possessing hair, a muscular diaphragm, three middle-ear ossicles, and a six-layered neocortex.',
                                                                children: [
                                                                  {
                                                                    id: 'monotremata',
                                                                    name: 'Monotremes',
                                                                    latin: 'Monotremata',
                                                                    mya: 180,
                                                                    rank: 'Order',
                                                                    clade: 'mammalia',
                                                                    extinct: false,
                                                                    note: 'Basal Australian and New Guinean mammals that retain egg-laying oviparity and a single cloaca alongside milk secretion directly through specialized abdominal skin patches.',
                                                                    children: [
                                                                      {
                                                                        id: 'ornithorhynchus-anatinus',
                                                                        name: 'Platypus',
                                                                        latin: 'Ornithorhynchus anatinus',
                                                                        mya: 60,
                                                                        rank: 'Species',
                                                                        clade: 'mammalia',
                                                                        extinct: false,
                                                                        note: 'Semi-aquatic mosaic carrying ten sex chromosomes, venomous male ankle spurs, and a duck-like bill packed with 40,000 electroreceptors to hunt shrimp eyes-closed underwater.'
                                                                      },
                                                                      {
                                                                        id: 'tachyglossidae',
                                                                        name: 'Echidna',
                                                                        latin: 'Tachyglossus aculeatus',
                                                                        mya: 50,
                                                                        rank: 'Family',
                                                                        clade: 'mammalia',
                                                                        extinct: false,
                                                                        note: 'Spiny ant-eating monotreme incubating leathery single eggs inside a temporary belly pouch while sniffing out subterranean prey with an electroreceptive snout.'
                                                                      }
                                                                    ]
                                                                  },
                                                                  {
                                                                    id: 'theria',
                                                                    name: 'Therian Mammals',
                                                                    latin: 'Theria',
                                                                    mya: 160,
                                                                    rank: 'Subclass',
                                                                    clade: 'mammalia',
                                                                    extinct: false,
                                                                    note: 'Live-bearing mammals that replaced shelled eggs with internal embryonic nourishment via a placenta derived partly from domesticated endogenous retroviruses.',
                                                                    children: [
                                                                      {
                                                                        id: 'marsupialia',
                                                                        name: 'Marsupials',
                                                                        latin: 'Marsupialia',
                                                                        mya: 80,
                                                                        rank: 'Infraclass',
                                                                        clade: 'mammalia',
                                                                        extinct: false,
                                                                        note: 'Pouched mammals giving birth to embryonic bean-sized joeys that crawl blindly into a maternal pouch to latch onto teats for months of external development.',
                                                                        children: [
                                                                          {
                                                                            id: 'osphranter-rufus',
                                                                            name: 'Red Kangaroo',
                                                                            latin: 'Osphranter rufus',
                                                                            mya: 5,
                                                                            rank: 'Species',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'The largest living marsupial, bounding across arid Australian outback plains while recycling 70% of each hop’s elastic energy in giant Achilles tendons.'
                                                                          },
                                                                          {
                                                                            id: 'phascolarctos-cinereus',
                                                                            name: 'Koala',
                                                                            latin: 'Phascolarctos cinereus',
                                                                            mya: 15,
                                                                            rank: 'Species',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'Arboreal eucalyptus specialist surviving on toxic leaves via massive CYP detoxification gene expansions, a two-meter cecum, and human-like ridged fingerprints.'
                                                                          },
                                                                          {
                                                                            id: 'thylacinus-cynocephalus',
                                                                            name: 'Thylacine',
                                                                            latin: 'Thylacinus cynocephalus',
                                                                            mya: 4,
                                                                            rank: 'Species',
                                                                            clade: 'mammalia',
                                                                            extinct: true,
                                                                            note: 'The extinct Tasmanian tiger—a striped carnivorous marsupial whose skull converged remarkably on placental wolves while carrying a rear-opening pouch.'
                                                                          }
                                                                        ]
                                                                      },
                                                                      {
                                                                        id: 'placentalia',
                                                                        name: 'Placental Mammals',
                                                                        latin: 'Placentalia',
                                                                        mya: 95,
                                                                        rank: 'Infraclass',
                                                                        clade: 'mammalia',
                                                                        extinct: false,
                                                                        note: 'Eutherians sustaining prolonged fetal growth inside a vascular chorioallantoic placenta, exploding after the K-Pg asteroid impact into bats, whales, elephants, carnivores, and primates.',
                                                                        children: [
                                                                          {
                                                                            id: 'xenarthra',
                                                                            name: 'Xenarthra',
                                                                            latin: 'Xenarthra',
                                                                            mya: 70,
                                                                            rank: 'Magnorder',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'South American native placentals—sloths, anteaters, and armadillos—distinguished by extra interlocking lumbar joints and low metabolic rates.',
                                                                            children: [
                                                                              {
                                                                                id: 'bradypus',
                                                                                name: 'Three-toed Sloth',
                                                                                latin: 'Bradypus tridactylus',
                                                                                mya: 15,
                                                                                rank: 'Genus',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Canopy folivore conserving energy with a 30-day leaf-digestion cycle and harboring mutualistic algae and moths inside its grooved outer fur.'
                                                                              },
                                                                              {
                                                                                id: 'priodontes-maximus',
                                                                                name: 'Giant Armadillo',
                                                                                latin: 'Priodontes maximus',
                                                                                mya: 10,
                                                                                rank: 'Species',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Armored excavator wielding 20-centimeter foreclaws to demolish termite mounds and dig burrows sheltering dozens of savanna vertebrate species.'
                                                                              }
                                                                            ]
                                                                          },
                                                                          {
                                                                            id: 'afrotheria',
                                                                            name: 'Afrotheria',
                                                                            latin: 'Afrotheria',
                                                                            mya: 75,
                                                                            rank: 'Superorder',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'An African-origin superorder uniting elephants, sirenians, hyraxes, aardvarks, and tenrecs—revealed by shared retroposon insertions rather than outward morphology.',
                                                                            children: [
                                                                              {
                                                                                id: 'loxodonta-africana',
                                                                                name: 'African Bush Elephant',
                                                                                latin: 'Loxodonta africana',
                                                                                mya: 6,
                                                                                rank: 'Species',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Earth’s largest terrestrial animal, operating a 40,000-muscle prehensile trunk, infrasonic seismic communication, and 20 copies of the tumor-suppressing TP53 gene.'
                                                                              },
                                                                              {
                                                                                id: 'mammuthus-primigenius',
                                                                                name: 'Woolly Mammoth',
                                                                                latin: 'Mammuthus primigenius',
                                                                                mya: 0.8,
                                                                                rank: 'Species',
                                                                                clade: 'mammalia',
                                                                                extinct: true,
                                                                                note: 'Ice-Age steppe proboscidean insulated by double-layered fur, cold-adapted hemoglobin, and spiraling four-meter tusks; isolated populations persisted on Wrangel Island until 4,000 years ago.'
                                                                              },
                                                                              {
                                                                                id: 'trichechus',
                                                                                name: 'Manatee',
                                                                                latin: 'Trichechus manatus',
                                                                                mya: 15,
                                                                                rank: 'Genus',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Gentle aquatic sirenian sharing a close aquatic ancestor with elephants, continuously marching forward replacement molars to grind abrasive seagrasses.'
                                                                              }
                                                                            ]
                                                                          },
                                                                          {
                                                                            id: 'laurasiatheria',
                                                                            name: 'Laurasiatheria',
                                                                            latin: 'Laurasiatheria',
                                                                            mya: 85,
                                                                            rank: 'Superorder',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'Northern supercontinent placentals spanning shrews, bats, carnivores, hoofed ungulates, and ocean-going whales.',
                                                                            children: [
                                                                              {
                                                                                id: 'chiroptera',
                                                                                name: 'Bats',
                                                                                latin: 'Chiroptera',
                                                                                mya: 60,
                                                                                rank: 'Order',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'The only mammals capable of true sustained powered flight, spreading elongated finger bones across patagial wings while accounting for over a fifth of all mammal species.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'desmodus-rotundus',
                                                                                    name: 'Vampire Bat',
                                                                                    latin: 'Desmodus rotundus',
                                                                                    mya: 10,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Echolocating New World leaf-nosed bat sensing warm livestock capillaries via infrared nose-leaf pits and forging reciprocal blood-sharing alliances among unrelated roostmates.'
                                                                                  },
                                                                                  {
                                                                                    id: 'pteropus',
                                                                                    name: 'Flying Fox',
                                                                                    latin: 'Pteropus vampyrus',
                                                                                    mya: 25,
                                                                                    rank: 'Genus',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Old World megabat navigating tropical island forests by keen color vision and smell rather than laryngeal sonar, serving as a vital long-distance pollinator and seed disperser.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'carnivora',
                                                                                name: 'Carnivora',
                                                                                latin: 'Carnivora',
                                                                                mya: 55,
                                                                                rank: 'Order',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Predatory mammals united by specialized scissor-like carnassial cheek teeth, splitting into dog-like caniforms and cat-like feliforms.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'canis-lupus',
                                                                                    name: 'Gray Wolf',
                                                                                    latin: 'Canis lupus',
                                                                                    mya: 1.5,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Cursorially enduring pack hunter across Northern Hemisphere ecosystems and the wild ancestor of all domestic dogs.'
                                                                                  },
                                                                                  {
                                                                                    id: 'panthera-uncia',
                                                                                    name: 'Snow Leopard',
                                                                                    latin: 'Panthera uncia',
                                                                                    mya: 3,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'High-altitude Central Asian felid leaping across cliff faces with a plush balancing tail as long as its body and widened nasal cavities for frigid thin air.'
                                                                                  },
                                                                                  {
                                                                                    id: 'ursus-maritimus',
                                                                                    name: 'Polar Bear',
                                                                                    latin: 'Ursus maritimus',
                                                                                    mya: 0.6,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Rapidly evolved Arctic marine bear descended from brown bears, sporting hollow translucent guard hairs over heat-absorbing black skin and fat-processing genetics.'
                                                                                  },
                                                                                  {
                                                                                    id: 'enhydra-lutris',
                                                                                    name: 'Sea Otter',
                                                                                    latin: 'Enhydra lutris',
                                                                                    mya: 2,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Blubberless marine mustelid insulated by the densest fur of any mammal (~150,000 hairs/cm²) while cracking sea urchins on chest-balanced stone anvils to safeguard kelp forests.'
                                                                                  },
                                                                                  {
                                                                                    id: 'mellivora-capensis',
                                                                                    name: 'Honey Badger',
                                                                                    latin: 'Mellivora capensis',
                                                                                    mya: 5,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Tenacious African and Asian mustelid protected by thick loose hide and mutated nicotinic receptors conferring resistance to cobra neurotoxins.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'cetartiodactyla',
                                                                                name: 'Cetartiodactyla',
                                                                                latin: 'Artiodactyla',
                                                                                mya: 60,
                                                                                rank: 'Order',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Even-toed hoofed mammals—deer, giraffes, cattle, camels, and hippos—whose phylogeny reveals whales nested right alongside hippopotamuses.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'giraffa',
                                                                                    name: 'Giraffe',
                                                                                    latin: 'Giraffa camelopardalis',
                                                                                    mya: 7,
                                                                                    rank: 'Genus',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'The tallest living land mammal, pumping blood two meters upward from a 600-gram heart through elastic cranial pressure buffers while still keeping just seven cervical vertebrae.'
                                                                                  },
                                                                                  {
                                                                                    id: 'hippopotamus-amphibius',
                                                                                    name: 'Hippopotamus',
                                                                                    latin: 'Hippopotamus amphibius',
                                                                                    mya: 7,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Semi-aquatic river megaherbivore secreting red-orange antibiotic sunscreen sweat and standing as the closest living terrestrial sister lineage to whales and dolphins.'
                                                                                  },
                                                                                  {
                                                                                    id: 'cetacea',
                                                                                    name: 'Cetaceans',
                                                                                    latin: 'Cetacea',
                                                                                    mya: 50,
                                                                                    rank: 'Infraorder',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Eocene wolf-sized coastal hoofed mammals that transitioned completely to ocean life, evolving horizontal tail flukes, blowholes, and unihemispheric sleep.',
                                                                                    children: [
                                                                                      {
                                                                                        id: 'balaenoptera-musculus',
                                                                                        name: 'Blue Whale',
                                                                                        latin: 'Balaenoptera musculus',
                                                                                        mya: 10,
                                                                                        rank: 'Species',
                                                                                        clade: 'mammalia',
                                                                                        extinct: false,
                                                                                        note: 'The heaviest animal ever known to inhabit Earth, reaching 30 meters and 170+ tons by lunge-filtering massive swarms of Antarctic krill through keratin baleen plates.'
                                                                                      },
                                                                                      {
                                                                                        id: 'odontoceti',
                                                                                        name: 'Toothed Whales',
                                                                                        latin: 'Odontoceti',
                                                                                        mya: 34,
                                                                                        rank: 'Parvorder',
                                                                                        clade: 'mammalia',
                                                                                        extinct: false,
                                                                                        note: 'Dolphins, porpoises, beaked whales, and sperm whales armed with nasal phonic lips and fatty melons to focus high-frequency echolocation clicks.',
                                                                                        children: [
                                                                                          {
                                                                                            id: 'physeter-macrocephalus',
                                                                                            name: 'Sperm Whale',
                                                                                            latin: 'Physeter macrocephalus',
                                                                                            mya: 20,
                                                                                            rank: 'Species',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'The largest toothed predator on Earth, housing an 8-kilogram brain and a giant spermaceti acoustic lens to focus the loudest biological sonar clicks in the ocean while hunting squid 2,000 meters down.'
                                                                                          },
                                                                                          {
                                                                                            id: 'orcinus-orca',
                                                                                            name: 'Orca',
                                                                                            latin: 'Orcinus orca',
                                                                                            mya: 5,
                                                                                            rank: 'Species',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'Cosmopolitan apex ocean dolphin organized into matrilineal pods that transmit dialect-specific vocalizations and specialized hunting cultures across generations.'
                                                                                          },
                                                                                          {
                                                                                            id: 'monodon-monoceros',
                                                                                            name: 'Narwhal',
                                                                                            latin: 'Monodon monoceros',
                                                                                            mya: 5,
                                                                                            rank: 'Species',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'High-Arctic whale whose left canine spirals outward into a three-meter sensory tusk threaded with millions of nerve endings detecting water salinity and temperature.'
                                                                                          }
                                                                                        ]
                                                                                      }
                                                                                    ]
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'perissodactyla',
                                                                                name: 'Perissodactyla',
                                                                                latin: 'Perissodactyla',
                                                                                mya: 56,
                                                                                rank: 'Order',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Odd-toed ungulates—horses, tapirs, and rhinoceroses—that bear weight on their enlarged central third digit and ferment fibrous grasses in the hindgut.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'equus-ferus-przewalskii',
                                                                                    name: "Przewalski's Horse",
                                                                                    latin: 'Equus ferus przewalskii',
                                                                                    mya: 0.5,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Stocky Mongolian steppe equid carrying 66 chromosomes rather than domestic horses’ 64, rescued from extinction in the wild through captive reintroduction.'
                                                                                  },
                                                                                  {
                                                                                    id: 'diceros-bicornis',
                                                                                    name: 'Black Rhinoceros',
                                                                                    latin: 'Diceros bicornis',
                                                                                    mya: 5,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Browser of African scrublands sporting a prehensile pointed upper lip and dual horns built entirely from tightly packed keratin fibers without a bony core.'
                                                                                  }
                                                                                ]
                                                                              }
                                                                            ]
                                                                          },
                                                                          {
                                                                            id: 'euarchontoglires',
                                                                            name: 'Euarchontoglires',
                                                                            latin: 'Euarchontoglires',
                                                                            mya: 85,
                                                                            rank: 'Superorder',
                                                                            clade: 'mammalia',
                                                                            extinct: false,
                                                                            note: 'The placental clade uniting Glires (rodents and lagomorphs) with Euarchonta (treeshrews, colugos, and primates).',
                                                                            children: [
                                                                              {
                                                                                id: 'glires',
                                                                                name: 'Rodents & Lagomorphs',
                                                                                latin: 'Glires',
                                                                                mya: 70,
                                                                                rank: 'Clade',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Gnawing mammals equipped with chisel-like, rootless ever-growing incisors faced with hard orange or white enamel. Account for over 40% of all living mammal species.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'hydrochoerus-hydrochaeris',
                                                                                    name: 'Capybara',
                                                                                    latin: 'Hydrochoerus hydrochaeris',
                                                                                    mya: 5,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'The largest living rodent, a semi-aquatic South American social grazer with webbed toes and eyes perched high on its skull like a miniature hippo.'
                                                                                  },
                                                                                  {
                                                                                    id: 'heterocephalus-glaber',
                                                                                    name: 'Naked Mole-Rat',
                                                                                    latin: 'Heterocephalus glaber',
                                                                                    mya: 30,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Eusocial East African subterranean rodent living over 30 years in hypoxic burrows, resistant to cancer and pain, and capable of metabolizing fructose anaerobically when oxygen runs out.'
                                                                                  },
                                                                                  {
                                                                                    id: 'oryctolagus-cuniculus',
                                                                                    name: 'European Rabbit',
                                                                                    latin: 'Oryctolagus cuniculus',
                                                                                    mya: 4,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Burrowing lagomorph distinguished from rodents by a tiny second pair of peg-like upper incisors and practice of cecotrophy to maximize nutrient absorption.'
                                                                                  }
                                                                                ]
                                                                              },
                                                                              {
                                                                                id: 'primates',
                                                                                name: 'Primates',
                                                                                latin: 'Primates',
                                                                                mya: 65,
                                                                                rank: 'Order',
                                                                                clade: 'mammalia',
                                                                                extinct: false,
                                                                                note: 'Arboreal-adapted mammals sporting forward-facing stereoscopic eyes, grasping opposable thumbs, flat nails instead of claws, and enlarged neocortical brains.',
                                                                                children: [
                                                                                  {
                                                                                    id: 'lemur-catta',
                                                                                    name: 'Ring-tailed Lemur',
                                                                                    latin: 'Lemur catta',
                                                                                    mya: 15,
                                                                                    rank: 'Species',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Female-dominant Malagasy strepsirrhine primate retaining a moist rhinarium nose, dental toothcomb, and scented wrist spurs used in stink-fighting displays.'
                                                                                  },
                                                                                  {
                                                                                    id: 'tarsius',
                                                                                    name: 'Tarsier',
                                                                                    latin: 'Tarsius tarsier',
                                                                                    mya: 35,
                                                                                    rank: 'Genus',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Nocturnal Southeast Asian haplorhine leaper whose gigantic immobile eyeballs each outweigh its entire brain, compensated by an owl-like 180-degree rotating neck.'
                                                                                  },
                                                                                  {
                                                                                    id: 'simiiformes',
                                                                                    name: 'Anthropoids',
                                                                                    latin: 'Simiiformes',
                                                                                    mya: 45,
                                                                                    rank: 'Infraorder',
                                                                                    clade: 'mammalia',
                                                                                    extinct: false,
                                                                                    note: 'Monkeys and apes united by fully enclosed bony eye sockets, fused frontal skull bones, and reliance on acute trichromatic or dichromatic color vision over smell.',
                                                                                    children: [
                                                                                      {
                                                                                        id: 'ateles',
                                                                                        name: 'Spider Monkey',
                                                                                        latin: 'Ateles geoffroyi',
                                                                                        mya: 15,
                                                                                        rank: 'Genus',
                                                                                        clade: 'mammalia',
                                                                                        extinct: false,
                                                                                        note: 'Canopy-dwelling New World platyrrhine monkey wielding a fifth-limb prehensile tail tipped with a tactile hairless friction pad resembling human palm skin.'
                                                                                      },
                                                                                      {
                                                                                        id: 'hominidae',
                                                                                        name: 'Great Apes',
                                                                                        latin: 'Hominidae',
                                                                                        mya: 18,
                                                                                        rank: 'Family',
                                                                                        clade: 'mammalia',
                                                                                        extinct: false,
                                                                                        note: 'Tailless brachiating hominoids featuring broad chests, rotating shoulder joints, mirror self-recognition, and complex social tool cultures.',
                                                                                        children: [
                                                                                          {
                                                                                            id: 'pongo',
                                                                                            name: 'Orangutan',
                                                                                            latin: 'Pongo abelii',
                                                                                            mya: 14,
                                                                                            rank: 'Genus',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'Asia’s sole great ape—an arboreal red-haired specialist crafting leafy umbrellas, nut-poking sticks, and medicinal plant poultices across Sumatran and Bornean rainforests.'
                                                                                          },
                                                                                          {
                                                                                            id: 'gorilla-beringei',
                                                                                            name: 'Mountain Gorilla',
                                                                                            latin: 'Gorilla beringei',
                                                                                            mya: 9,
                                                                                            rank: 'Species',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'The largest living primate, thriving in Virunga misty cloud forests in cohesive silverback-led groups communicating via 25+ distinct vocalizations and chest-beats.'
                                                                                          },
                                                                                          {
                                                                                            id: 'hominini',
                                                                                            name: 'Hominini',
                                                                                            latin: 'Hominini',
                                                                                            mya: 7,
                                                                                            rank: 'Tribe',
                                                                                            clade: 'mammalia',
                                                                                            extinct: false,
                                                                                            note: 'African apes sharing ~99% DNA identity across chimpanzees, bonobos, and humans, diverging roughly six to seven million years ago.',
                                                                                            children: [
                                                                                              {
                                                                                                id: 'pan-troglodytes',
                                                                                                name: 'Chimpanzee',
                                                                                                latin: 'Pan troglodytes',
                                                                                                mya: 2,
                                                                                                rank: 'Species',
                                                                                                clade: 'mammalia',
                                                                                                extinct: false,
                                                                                                note: 'Tool-fashioning ape using termite-fishing probes, stone nut-cracking anvils, and wooden spears while exhibiting multi-male territorial coalitions and regional cultural traditions.'
                                                                                              },
                                                                                              {
                                                                                                id: 'pan-paniscus',
                                                                                                name: 'Bonobo',
                                                                                                latin: 'Pan paniscus',
                                                                                                mya: 2,
                                                                                                rank: 'Species',
                                                                                                clade: 'mammalia',
                                                                                                extinct: false,
                                                                                                note: 'Congo Basin sister species to the chimpanzee forming female-coalition societies that resolve tension peacefully through grooming, food sharing, and social bonding.'
                                                                                              },
                                                                                              {
                                                                                                id: 'hominina',
                                                                                                name: 'Hominins',
                                                                                                latin: 'Hominina',
                                                                                                mya: 6.5,
                                                                                                rank: 'Subtribe',
                                                                                                clade: 'hominina',
                                                                                                extinct: false,
                                                                                                note: 'The bipedal human lineage distinguished by an anteriorly positioned foramen magnum, arched feet, reduced canine teeth, and progressive encephalization.',
                                                                                                children: [
                                                                                                  {
                                                                                                    id: 'australopithecus-afarensis',
                                                                                                    name: 'Australopithecus afarensis',
                                                                                                    latin: 'Australopithecus afarensis',
                                                                                                    mya: 3.9,
                                                                                                    rank: 'Species',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: true,
                                                                                                    note: 'Pliocene East African hominin famous from the "Lucy" skeleton and Laetoli volcanic ash footprints, walking fully upright while retaining long climbing arms and a 430 cm³ brain.'
                                                                                                  },
                                                                                                  {
                                                                                                    id: 'homo-habilis',
                                                                                                    name: 'Homo habilis',
                                                                                                    latin: 'Homo habilis',
                                                                                                    mya: 2.4,
                                                                                                    rank: 'Species',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: true,
                                                                                                    note: 'Early Pleistocene "handy man" of Olduvai Gorge linking expanded 600+ cm³ brains with Oldowan flaked stone choppers used to butcher savanna carcasses.'
                                                                                                  },
                                                                                                  {
                                                                                                    id: 'homo-erectus',
                                                                                                    name: 'Homo erectus',
                                                                                                    latin: 'Homo erectus',
                                                                                                    mya: 1.9,
                                                                                                    rank: 'Species',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: true,
                                                                                                    note: 'Long-legged endurance runner and the first hominin to disperse out of Africa across Eurasia, mastering Acheulean handaxes and controlled hearth fire over nearly 1.8 million years.'
                                                                                                  },
                                                                                                  {
                                                                                                    id: 'homo-neanderthalensis',
                                                                                                    name: 'Neanderthal',
                                                                                                    latin: 'Homo neanderthalensis',
                                                                                                    mya: 0.4,
                                                                                                    rank: 'Species',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: true,
                                                                                                    note: 'Cold-adapted Eurasian hominin with brains averaging larger than modern humans’, crafting Mousterian spears, birch-tar adhesives, ochre art, and caring for injured kin; lives on via 1–2% DNA in non-African humans.'
                                                                                                  },
                                                                                                  {
                                                                                                    id: 'denisovans',
                                                                                                    name: 'Denisovans',
                                                                                                    latin: 'Homo sapiens ssp. Denisova',
                                                                                                    mya: 0.4,
                                                                                                    rank: 'Clade',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: true,
                                                                                                    note: 'Enigmatic Asian sister group to Neanderthals first identified solely from ancient finger-bone DNA in Siberia’s Denisova Cave; contributed high-altitude EPAS1 hypoxia adaptation to Tibetans and DNA to Melanesians.'
                                                                                                  },
                                                                                                  {
                                                                                                    id: 'homo-sapiens',
                                                                                                    name: 'Homo sapiens',
                                                                                                    latin: 'Homo sapiens',
                                                                                                    mya: 0.3,
                                                                                                    rank: 'Species',
                                                                                                    clade: 'hominina',
                                                                                                    extinct: false,
                                                                                                    note: 'Anatomically modern humans emerging in Africa around 300,000 years ago with globular crania, cumulative symbolic language, and planetary-scale cultural niche construction.'
                                                                                                  }
                                                                                                ]
                                                                                              }
                                                                                            ]
                                                                                          }
                                                                                        ]
                                                                                      }
                                                                                    ]
                                                                                  }
                                                                                ]
                                                                              }
                                                                            ]
                                                                          }
                                                                        ]
                                                                      }
                                                                    ]
                                                                  }
                                                                ]
                                                              }
                                                            ]
                                                          }
                                                        ]
                                                      }
                                                    ]
                                                  }
                                                ]
                                              }
                                            ]
                                          }
                                        ]
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  crossLinks: [
    {
      source: 'alphaproteobacteria',
      target: 'eukaryota',
      label: 'Mitochondrial Endosymbiosis (~1.8 Ga)',
      kind: 'endosymbiosis'
    },
    {
      source: 'cyanobacteria',
      target: 'archaeplastida',
      label: 'Primary Chloroplast Endosymbiosis (~1.6 Ga)',
      kind: 'endosymbiosis'
    },
    {
      source: 'rhodophyta',
      target: 'stramenopiles',
      label: 'Secondary Red-Algal Plastid Acquisition',
      kind: 'endosymbiosis'
    },
    {
      source: 'cephalopoda',
      target: 'vertebrata',
      label: 'Camera-Type Eye Convergent Evolution',
      kind: 'convergence'
    },
    {
      source: 'chiroptera',
      target: 'odontoceti',
      label: 'Biosonar Echolocation & Prestin Convergence',
      kind: 'convergence'
    },
    {
      source: 'pterosauria',
      target: 'aves',
      label: 'Vertebrate Powered Flight Convergence',
      kind: 'convergence'
    },
    {
      source: 'insecta',
      target: 'chiroptera',
      label: 'Independent Powered Winged Flight',
      kind: 'convergence'
    },
    {
      source: 'noctiluca',
      target: 'mycena-chlorophos',
      label: 'Independent Luciferin Bioluminescence',
      kind: 'convergence'
    }
  ],
  tour: [
    'luca',
    'cyanobacteria',
    'asgardarchaeota',
    'eukaryota',
    'cephalopoda',
    'tiktaalik',
    'tyrannosaurus-rex',
    'homo-sapiens'
  ]
};

  HC.data.TREE_OF_LIFE = TREE_OF_LIFE;
})();
