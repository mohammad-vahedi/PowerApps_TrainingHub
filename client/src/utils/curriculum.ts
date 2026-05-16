export interface SubTopic {
  key: string;
  label: string;
}

export interface Section {
  title: string;
  subtopics: SubTopic[];
}

export interface Module {
  key: string;
  number: number;
  title: string;
  sections: Section[];
}

export interface CurriculumTrack {
  label: string;
  color: string;
  modules: Module[];
}

export type TrackKey = 'PL-100' | 'PL-200' | 'PL-400';

export const CURRICULUM: Record<TrackKey, CurriculumTrack> = {
  'PL-100': {
    label: 'Power Platform App Maker',
    color: 'bg-blue-500',
    modules: [
      {
        key: 'canvas-apps-fundamentals',
        number: 1,
        title: 'Canvas Apps Fundamentals',
        sections: [
          {
            title: 'Core concepts to master',
            subtopics: [
              { key: 'difference-canvas-model-driven', label: 'Difference between canvas apps and model-driven apps' },
              { key: 'creating-blank-vs-datasource', label: 'Creating a blank app vs. starting from a data source' },
              { key: 'app-studio', label: 'Understanding the app studio (tree view, properties pane, formula bar)' },
              { key: 'publishing-sharing', label: 'Publishing and sharing apps with users or groups' },
              { key: 'app-lifecycle', label: 'App lifecycle: draft, published, versioning' },
              { key: 'responsive-layout', label: 'Responsive layout basics (flexible height, scale to fit)' },
            ],
          },
        ],
      },
      {
        key: 'power-fx-formulas',
        number: 2,
        title: 'Power Fx Formulas & Functions',
        sections: [
          {
            title: 'Essential formulas',
            subtopics: [
              { key: 'if-switch', label: 'If / Switch — conditional logic and branching' },
              { key: 'filter-search-lookup', label: 'Filter / Search / LookUp — querying records from tables' },
              { key: 'patch', label: 'Patch — create or update a single record' },
              { key: 'submitform-resetform-newform', label: 'SubmitForm / ResetForm / NewForm — form lifecycle control' },
              { key: 'concat-concatenate-text', label: 'Concat / Concatenate / Text — string manipulation' },
              { key: 'dateadd-datediff-now-today', label: 'DateAdd / DateDiff / Now / Today — date & time functions' },
              { key: 'isblank-isempty-coalesce', label: 'IsBlank / IsEmpty / Coalesce — null-safety checks' },
              { key: 'chaining-formulas', label: 'Chaining formulas with semicolons in behavior properties' },
            ],
          },
        ],
      },
      {
        key: 'variables',
        number: 3,
        title: 'Variables — Set & UpdateContext',
        sections: [
          {
            title: 'Global variables (Set)',
            subtopics: [
              { key: 'global-available-all-screens', label: 'Available across all screens in the app' },
              { key: 'global-declared-set', label: 'Declared with Set(varName, value)' },
              { key: 'global-use-cases', label: 'Use for user session data, toggle states, shared values' },
              { key: 'global-persists-navigation', label: 'Persists when navigating between screens' },
            ],
          },
          {
            title: 'Context variables (UpdateContext)',
            subtopics: [
              { key: 'context-scoped-current-screen', label: 'Scoped only to the current screen' },
              { key: 'context-declared-updatecontext', label: 'Declared with UpdateContext({varName: value})' },
              { key: 'context-navigate-parameter', label: 'Can be passed to another screen via Navigate\'s context parameter' },
              { key: 'context-local-ui-state', label: 'Best for local UI state (dialog open/close, loading flag)' },
            ],
          },
        ],
      },
      {
        key: 'collections',
        number: 4,
        title: 'Collections & Data Operations',
        sections: [
          {
            title: 'Key operations',
            subtopics: [
              { key: 'collect', label: 'Collect — add records to a collection (creates it if needed)' },
              { key: 'clearcollect', label: 'ClearCollect — clear and repopulate in one step' },
              { key: 'remove-removeif', label: 'Remove / RemoveIf — delete specific records' },
              { key: 'sort-sortbycolumns', label: 'Sort / SortByColumns — order records in a collection' },
              { key: 'collections-in-memory', label: 'Collections live in memory — not persisted across sessions' },
              { key: 'local-cache-pattern', label: 'Use as a local cache to reduce repeated connector calls' },
              { key: 'nesting-tables', label: 'Nesting tables: collection of records with nested table columns' },
            ],
          },
        ],
      },
      {
        key: 'data-sources-delegation',
        number: 5,
        title: 'Data Sources & Delegation',
        sections: [
          {
            title: 'Delegation basics',
            subtopics: [
              { key: 'delegation-definition', label: 'Delegation = processing happens at the data source, not locally' },
              { key: 'default-row-limit', label: 'Default row limit is 500 (max 2000) for non-delegable queries' },
              { key: 'blue-underlines', label: 'Blue underlines in the formula bar = delegation warning' },
              { key: 'non-delegable-functions', label: 'Not all functions delegate: e.g. Search() is not delegable for SharePoint' },
              { key: 'filter-delegable', label: 'Use Filter() with delegable predicates whenever possible' },
            ],
          },
          {
            title: 'Common connectors',
            subtopics: [
              { key: 'standard-connectors', label: 'Standard connectors: SharePoint, Dataverse, Excel Online, SQL' },
              { key: 'premium-connectors', label: 'Premium connectors require a per-app or per-user license' },
              { key: 'custom-connectors-rest', label: 'Custom connectors wrap any REST API' },
              { key: 'throttling-limits', label: 'Connector throttling and daily API call limits to know' },
            ],
          },
        ],
      },
      {
        key: 'sharepoint-lists',
        number: 6,
        title: 'SharePoint Lists as Data Source',
        sections: [
          {
            title: 'Integration essentials',
            subtopics: [
              { key: 'sp-connector', label: 'Connecting via the SharePoint connector (standard, no premium needed)' },
              { key: 'sp-column-types', label: 'Supported column types and how they map to Power Apps controls' },
              { key: 'sp-choice-lookup', label: 'Choice columns → Dropdown, lookup columns → ComboBox' },
              { key: 'sp-read-write', label: 'Read with Filter(), write with Patch() or SubmitForm()' },
              { key: 'sp-list-views', label: 'SharePoint List Views can be referenced in queries' },
              { key: 'sp-versioning-permissions', label: 'Versioning and permissions affect what records users see' },
              { key: 'sp-delegation-indexed', label: 'Delegation support: Filter on indexed columns for best performance' },
            ],
          },
        ],
      },
      {
        key: 'gallery-form-navigation',
        number: 7,
        title: 'Gallery, Form & Screen Navigation',
        sections: [
          {
            title: 'Gallery',
            subtopics: [
              { key: 'gallery-items', label: 'Gallery Items property is the data source or collection' },
              { key: 'thisitem', label: 'ThisItem — reference current record inside a gallery template' },
              { key: 'gallery-selected', label: 'Gallery Selected — passes selected record to forms or screens' },
              { key: 'gallery-layouts', label: 'Vertical, horizontal, and flexible-height gallery layouts' },
            ],
          },
          {
            title: 'Form & navigation',
            subtopics: [
              { key: 'edit-vs-display-form', label: 'Edit Form vs Display Form — when to use each' },
              { key: 'form-modes', label: 'Form modes: New, Edit, View — set via NewForm() / EditForm()' },
              { key: 'navigate-function', label: 'Navigate(Screen, Transition) — move between screens' },
              { key: 'back-function', label: 'Back() function for breadcrumb-style navigation' },
              { key: 'pass-context', label: 'Pass context between screens using Navigate\'s third parameter' },
            ],
          },
        ],
      },
      {
        key: 'json-in-power-apps',
        number: 8,
        title: 'Working with JSON in Power Apps',
        sections: [
          {
            title: 'JSON handling',
            subtopics: [
              { key: 'json-function', label: 'JSON() function — serialize a record or table to a JSON string' },
              { key: 'parsejson', label: 'ParseJSON() — deserialize a JSON string into an untyped object' },
              { key: 'nested-dot-notation', label: 'Accessing nested fields with dot notation after ParseJSON' },
              { key: 'type-casting', label: 'Type-casting untyped values: Text(), Value(), Boolean()' },
              { key: 'http-responses', label: 'Common use case: reading HTTP responses from Power Automate flows' },
              { key: 'json-arrays', label: 'Handling arrays in JSON — converting to Power Apps tables' },
            ],
          },
        ],
      },
      {
        key: 'basic-power-automate',
        number: 9,
        title: 'Basic Power Automate Triggers',
        sections: [
          {
            title: 'Common trigger types',
            subtopics: [
              { key: 'automated-triggers', label: 'Automated triggers — fires on an event (e.g. new SharePoint item)' },
              { key: 'instant-triggers', label: 'Instant triggers — manually started from Power Apps or Teams' },
              { key: 'scheduled-triggers', label: 'Scheduled triggers — runs on a recurrence (daily, weekly)' },
              { key: 'connector-triggers', label: 'Connector triggers — e.g. "When an email arrives" in Outlook' },
            ],
          },
          {
            title: 'Power Apps ↔ Automate integration',
            subtopics: [
              { key: 'add-flow-to-app', label: 'Add a flow to an app using the Power Automate pane in Studio' },
              { key: 'call-flow-onselect', label: 'Call a flow from a button\'s OnSelect with FlowName.Run()' },
              { key: 'pass-parameters', label: 'Pass parameters from Power Apps to a flow trigger' },
              { key: 'receive-json-response', label: 'Receive a JSON response back and parse it with ParseJSON' },
            ],
          },
        ],
      },
    ],
  },
  'PL-200': {
    label: 'Functional Consultant',
    color: 'bg-emerald-500',
    modules: [
      {
        key: 'solution-architecture',
        number: 1,
        title: 'Solution Architecture & Environment Strategy',
        sections: [
          {
            title: 'Environments',
            subtopics: [
              { key: 'environment-types', label: 'Types: default, sandbox, production, developer, trial' },
              { key: 'when-to-use-each', label: 'When to use each type — exam loves scenario questions here' },
              { key: 'environment-lifecycle', label: 'Environment lifecycle: create, copy, reset, delete' },
              { key: 'region-data-residency', label: 'Region selection and its impact on data residency' },
              { key: 'managed-environments', label: 'Managed Environments and governance policies' },
            ],
          },
          {
            title: 'Architecture patterns',
            subtopics: [
              { key: 'single-vs-multi-env', label: 'Single vs. multi-environment strategies (dev → test → prod)' },
              { key: 'environment-variables', label: 'Environment variables — decouple config from solution logic' },
              { key: 'coe-starter-kit', label: 'Center of Excellence (CoE) starter kit purpose & components' },
              { key: 'tenant-vs-env-settings', label: 'Tenant-level vs. environment-level settings' },
              { key: 'dlp-policies', label: 'Data loss prevention (DLP) policy scope and classification' },
            ],
          },
        ],
      },
      {
        key: 'model-driven-apps',
        number: 2,
        title: 'Model-Driven Apps Concepts',
        sections: [
          {
            title: 'App structure',
            subtopics: [
              { key: 'data-first', label: 'Model-driven apps are data-first — driven by Dataverse schema' },
              { key: 'site-map', label: 'Site map: areas, groups, subareas — app navigation structure' },
              { key: 'views', label: 'Views: public, personal, system — how to configure and expose' },
              { key: 'forms', label: 'Forms: main, quick create, quick view, card — when to use each' },
              { key: 'dashboards', label: 'Dashboards: system vs. interactive dashboards' },
            ],
          },
          {
            title: 'Customization',
            subtopics: [
              { key: 'columns-tables-relationships', label: 'Columns, tables, and relationships in Dataverse define the app' },
              { key: 'business-rules', label: 'Business rules — client-side logic without code (show/hide/required)' },
              { key: 'modern-commanding', label: 'Command bar customization with Power Fx (modern commanding)' },
              { key: 'embedded-canvas', label: 'Embedded canvas app inside a model-driven form' },
              { key: 'ribbon-vs-command-bar', label: 'Ribbon vs. command bar — know the generational difference' },
            ],
          },
        ],
      },
      {
        key: 'business-process-flows',
        number: 3,
        title: 'Business Process Flows',
        sections: [
          {
            title: 'BPF essentials',
            subtopics: [
              { key: 'bpf-stages', label: 'BPFs guide users through stages — they live on a Dataverse table row' },
              { key: 'stages-and-steps', label: 'Stages and steps: steps are fields inside a stage, required or optional' },
              { key: 'cross-table-bpf', label: 'Multiple tables in one BPF — cross-table business processes' },
              { key: 'branching-conditions', label: 'Branching conditions — route users to different next stages' },
              { key: 'bpf-vs-br-vs-pa', label: 'BPF vs. Business Rule vs. Power Automate — know which to use when' },
              { key: 'action-steps', label: 'Action steps inside a BPF — trigger on-demand actions mid-process' },
              { key: 'bpf-security', label: 'Security: only users with the BPF\'s security role see it' },
              { key: 'monitoring-instances', label: 'Monitoring active process instances and switching processes on a record' },
            ],
          },
        ],
      },
      {
        key: 'cloud-flows',
        number: 4,
        title: 'Power Automate Cloud Flows',
        sections: [
          {
            title: 'Flow types & triggers',
            subtopics: [
              { key: 'flow-types', label: 'Automated, instant, scheduled — differences and licensing impact' },
              { key: 'dataverse-triggers', label: 'Dataverse triggers: when a row is added, modified, or deleted' },
              { key: 'trigger-conditions', label: 'Trigger conditions — filter expressions to avoid unnecessary runs' },
              { key: 'trigger-outputs', label: 'Trigger outputs: triggerOutputs() vs. dynamic content' },
              { key: 'child-flows', label: 'Child flows — modular, reusable flows called from a parent' },
            ],
          },
          {
            title: 'Actions & control',
            subtopics: [
              { key: 'control-actions', label: 'Apply to each, condition, switch, do until, scope actions' },
              { key: 'variables-flows', label: 'Variables: initialize, set, append — used across parallel branches' },
              { key: 'compose-select', label: 'Compose & Select actions — transform data without extra steps' },
              { key: 'error-handling', label: 'Error handling: configure run after (succeeded / failed / skipped)' },
              { key: 'concurrency-control', label: 'Concurrency control on loops — prevent throttling issues' },
              { key: 'approval-flows', label: 'Approval flows — built-in approval action and adaptive cards' },
            ],
          },
        ],
      },
      {
        key: 'connectors',
        number: 5,
        title: 'Connectors & Connection References',
        sections: [
          {
            title: 'Connector types',
            subtopics: [
              { key: 'standard-vs-premium', label: 'Standard vs. premium connectors — licensing boundary' },
              { key: 'builtin-vs-api', label: 'Built-in vs. API connectors — performance implications' },
              { key: 'custom-connectors-openapi', label: 'Custom connectors: OpenAPI spec, authentication types' },
              { key: 'on-prem-gateway', label: 'On-premises data gateway — when and how to use it' },
              { key: 'vnet-gateway', label: 'Virtual Network data gateway — for Azure-hosted data sources' },
            ],
          },
          {
            title: 'Connection references',
            subtopics: [
              { key: 'connection-ref-definition', label: 'Connection reference = a pointer to a connector inside a solution' },
              { key: 'decouples-credentials', label: 'Decouples flows from a specific user\'s credentials' },
              { key: 'required-for-alm', label: 'Required for ALM — flows must use connection references, not direct connections' },
              { key: 'update-after-import', label: 'Update connection references after importing a solution to a new env' },
              { key: 'shared-vs-per-user', label: 'Shared connections vs. per-user connections — know the difference' },
            ],
          },
        ],
      },
      {
        key: 'sharepoint-integration',
        number: 6,
        title: 'SharePoint Integration Patterns',
        sections: [
          {
            title: 'Read & write patterns',
            subtopics: [
              { key: 'powerapps-sp-delegation', label: 'Power Apps + SharePoint List — canvas app with delegation awareness' },
              { key: 'pa-triggers-sp', label: 'Power Automate triggers on list item created/modified/deleted' },
              { key: 'get-items-vs-get-item', label: 'Get items vs. Get item — batch read vs. single record by ID' },
              { key: 'update-vs-http', label: 'Update item vs. Send an HTTP request to SharePoint (advanced ops)' },
              { key: 'document-libraries', label: 'Document libraries — managing files, metadata, and permissions' },
            ],
          },
          {
            title: 'Advanced patterns',
            subtopics: [
              { key: 'sp-staging-dataverse', label: 'SharePoint as a staging layer before writing to Dataverse' },
              { key: 'lookup-columns-handling', label: 'Handling lookup columns — ID vs. display value in flows' },
              { key: 'content-approval', label: 'Content approval workflows triggered from SharePoint' },
              { key: 'sp-not-dataverse', label: 'Caution: SharePoint is not a replacement for Dataverse at scale' },
              { key: 'sp-throttling', label: 'Throttling limits — SharePoint connector rate limits in flows' },
            ],
          },
        ],
      },
      {
        key: 'dataverse',
        number: 7,
        title: 'Dataverse Fundamentals',
        sections: [
          {
            title: 'Data model',
            subtopics: [
              { key: 'table-types', label: 'Standard, activity, virtual, and elastic tables — differences' },
              { key: 'column-types', label: 'Column types: text, choice, lookup, calculated, rollup, formula' },
              { key: 'relationships', label: 'Relationships: 1:N, N:1, N:N — cascade behaviors matter for delete' },
              { key: 'managed-vs-unmanaged', label: 'Managed vs. unmanaged metadata layers' },
              { key: 'alternate-keys', label: 'Alternate keys — used for upsert operations and deduplication' },
            ],
          },
          {
            title: 'Logic & storage',
            subtopics: [
              { key: 'plugins-vs-pa', label: 'Plugins vs. Power Automate — when server-side logic lives where' },
              { key: 'dataverse-search', label: 'Dataverse search vs. quick find vs. relevance search' },
              { key: 'auditing', label: 'Auditing — table and column level, viewing audit history' },
              { key: 'capacity', label: 'Dataverse capacity: database, file, and log storage types' },
              { key: 'choices-global-local', label: 'Choices (global option sets) vs. local choices — reuse strategy' },
            ],
          },
        ],
      },
      {
        key: 'json-in-power-automate',
        number: 8,
        title: 'JSON in Power Automate',
        sections: [
          {
            title: 'JSON operations',
            subtopics: [
              { key: 'parse-json-action', label: 'Parse JSON action — define a schema to extract typed dynamic content' },
              { key: 'generate-schema', label: 'Generate schema from a sample payload — paste a real response to auto-build' },
              { key: 'compose-action', label: 'Compose action — build a JSON object manually using expressions' },
              { key: 'nested-properties', label: 'Accessing nested properties: body(\'Parse_JSON\')?[\'key\']?[\'nestedKey\']' },
              { key: 'arrays-apply-each', label: 'Handling arrays in JSON: use Apply to each after Parse JSON on an array' },
              { key: 'json-expression', label: 'json() expression — convert a string to a JSON object inline' },
              { key: 'string-expression', label: 'string() expression — serialize an object back to a JSON string' },
              { key: 'null-handling', label: 'Null handling: coalesce() and if(empty(...)) patterns' },
              { key: 'http-action', label: 'HTTP action — call any REST API and parse the response body' },
            ],
          },
        ],
      },
      {
        key: 'security-sharing',
        number: 9,
        title: 'Security Roles & Sharing',
        sections: [
          {
            title: 'Security model',
            subtopics: [
              { key: 'security-hierarchy', label: 'Dataverse security model: organization → business unit → team → user' },
              { key: 'role-privileges', label: 'Security role privileges: Create, Read, Write, Delete, Append, Assign, Share' },
              { key: 'access-levels', label: 'Access levels: user, business unit, parent BU, organization' },
              { key: 'role-inheritance', label: 'Role inheritance — roles are additive, most permissive wins' },
              { key: 'column-level-security', label: 'Column-level security — restrict access to sensitive fields' },
            ],
          },
          {
            title: 'Sharing & teams',
            subtopics: [
              { key: 'owner-vs-access-teams', label: 'Owner teams vs. access teams — access teams don\'t own records' },
              { key: 'aad-group-teams', label: 'AAD group teams — link an Entra ID group to a Dataverse team' },
              { key: 'sharing-record', label: 'Sharing a record directly — grants access without a role change' },
              { key: 'app-sharing', label: 'App sharing: share the canvas app AND the underlying data separately' },
              { key: 'hierarchical-security', label: 'Hierarchical security — manager access to subordinate records' },
            ],
          },
        ],
      },
      {
        key: 'alm-basics',
        number: 10,
        title: 'ALM Basics — Solutions, Export & Import',
        sections: [
          {
            title: 'Solutions',
            subtopics: [
              { key: 'managed-vs-unmanaged-solutions', label: 'Managed vs. unmanaged solutions — managed = locked in target env' },
              { key: 'publisher-prefix', label: 'Publisher prefix — always set before adding components' },
              { key: 'adding-components', label: 'Adding components: tables, flows, apps, connection references, env variables' },
              { key: 'solution-layers', label: 'Solution layers — managed properties control what can be customized' },
              { key: 'segmented-solutions', label: 'Segmented solutions — include only specific table assets (not full table)' },
            ],
          },
          {
            title: 'Export & import',
            subtopics: [
              { key: 'export-import-flow', label: 'Export unmanaged from dev, import managed to test/prod' },
              { key: 'upgrade-vs-update', label: 'Upgrade vs. update — upgrade removes old components, update does not' },
              { key: 'pipelines', label: 'Pipelines for Power Platform — automated deployment between environments' },
              { key: 'env-vars-after-import', label: 'Environment variables must be updated after import — no auto-carry' },
              { key: 'connection-refs-remap', label: 'Connection references must be re-mapped in each target environment' },
              { key: 'version-control', label: 'Version control with Azure DevOps or GitHub (pac CLI basics)' },
            ],
          },
        ],
      },
    ],
  },
  'PL-400': {
    label: 'Power Platform Developer',
    color: 'bg-purple-600',
    modules: [
      {
        key: 'javascript-client-scripting',
        number: 1,
        title: 'JavaScript Web Resources & Client Scripting',
        sections: [
          {
            title: 'Web resource basics',
            subtopics: [
              { key: 'web-resource-types', label: 'Web resource types: JS, HTML, CSS, images, RESX — when each applies' },
              { key: 'registering-events', label: 'Registering a JS web resource to a form event (OnLoad, OnSave, OnChange)' },
              { key: 'dependency-declaration', label: 'Dependency declaration — list web resources a script depends on' },
              { key: 'caching-versioning', label: 'Caching & versioning: append ?ver= to bust browser cache after updates' },
              { key: 'naming-convention', label: 'Solution-aware naming convention: publisher_/folder/filename.js' },
            ],
          },
          {
            title: 'Script patterns',
            subtopics: [
              { key: 'iife-namespace', label: 'IIFE namespace pattern — avoid polluting global scope' },
              { key: 'execution-context', label: 'Passing execution context as first argument — always enable it' },
              { key: 'async-patterns', label: 'Async patterns: async/await in OnLoad with proper error handling' },
              { key: 'web-api-from-js', label: 'Calling Dataverse Web API from JS: Xrm.WebApi.retrieveMultipleRecords()' },
              { key: 'supported-vs-unsupported', label: 'Unsupported vs. supported client APIs — exam tests the boundary' },
            ],
          },
        ],
      },
      {
        key: 'client-api',
        number: 2,
        title: 'Client API — Xrm.Page & formContext',
        sections: [
          {
            title: 'formContext essentials',
            subtopics: [
              { key: 'xrm-page-deprecated', label: 'Xrm.Page is deprecated — always use executionContext.getFormContext()' },
              { key: 'getattribute', label: 'formContext.getAttribute(name) — get column object, then .getValue()' },
              { key: 'getcontrol', label: 'formContext.getControl(name) — get UI control, then .setVisible() / .setDisabled()' },
              { key: 'attribute-vs-control', label: 'Difference between attribute (data) and control (UI) — critical exam concept' },
              { key: 'form-notification', label: 'formContext.ui.setFormNotification() — show inline banner messages' },
              { key: 'get-entity-id', label: 'formContext.data.entity.getId() — get the current record GUID' },
            ],
          },
          {
            title: 'Events & save',
            subtopics: [
              { key: 'save-mode', label: 'Save events: getSaveMode() — distinguish manual save vs. autosave vs. close' },
              { key: 'prevent-default', label: 'preventDefault() on save context — cancel the save with a reason' },
              { key: 'onchange-handler', label: 'OnChange handler — fires when a field value changes, not on load' },
              { key: 'async-onsave', label: 'Asynchronous OnSave — return a Promise to block save until async work completes' },
              { key: 'tab-section-visibility', label: 'Tab and section show/hide: formContext.ui.tabs.get(name).setVisible()' },
              { key: 'lookup-filter', label: 'Lookup filter: addPreSearch and addCustomFilter patterns' },
            ],
          },
        ],
      },
      {
        key: 'pcf-components',
        number: 3,
        title: 'PCF Components',
        sections: [
          {
            title: 'Component anatomy',
            subtopics: [
              { key: 'field-vs-dataset', label: 'Two types: field component (replaces a column control) vs. dataset component (replaces a grid/gallery)' },
              { key: 'manifest-file', label: 'Manifest file (ControlManifest.Input.xml) — declare properties, resources, feature usage' },
              { key: 'property-types', label: 'Property types: SingleLine.Text, Decimal, TwoOptions, Lookup.Simple, DataSet' },
              { key: 'lifecycle-methods', label: 'Lifecycle methods: init(), updateView(), getOutputs(), destroy()' },
              { key: 'notify-output-changed', label: 'notifyOutputChanged() — tells the platform the component has new output values' },
            ],
          },
          {
            title: 'Development & deployment',
            subtopics: [
              { key: 'pcf-tooling', label: 'Tooling: pac pcf init, npm install, npm run build, test harness via npm start' },
              { key: 'react-virtual-controls', label: 'React + virtual controls — recommended for new components (no direct DOM manipulation)' },
              { key: 'context-object', label: 'Context object: context.parameters, context.webAPI, context.navigation' },
              { key: 'packaging-solution', label: 'Packaging into a solution: pac solution add-reference then msbuild /t:build' },
              { key: 'feature-usage-flags', label: 'Feature usage flags in manifest: useFullScreen, Device.captureAudio, etc.' },
              { key: 'pcf-canvas-limitation', label: 'Known limitation: PCF in canvas apps has fewer context APIs than model-driven' },
            ],
          },
        ],
      },
      {
        key: 'custom-connectors',
        number: 4,
        title: 'Custom Connectors — OpenAPI / Swagger',
        sections: [
          {
            title: 'Building a connector',
            subtopics: [
              { key: 'four-creation-ways', label: 'Four ways to create: from blank, from OpenAPI file, from Postman collection, from Azure API Management' },
              { key: 'openapi-spec', label: 'OpenAPI 2.0 (Swagger) spec — PL-400 does not require OpenAPI 3.0 knowledge' },
              { key: 'security-types', label: 'Security types: No auth, API key, Basic, OAuth 2.0, Windows auth' },
              { key: 'actions-vs-triggers', label: 'Actions vs. triggers — triggers require a polling or webhook pattern' },
              { key: 'webhook-triggers', label: 'Webhook triggers: x-ms-notification-content and subscription management' },
              { key: 'response-schema', label: 'Response schema — define it so Power Automate surfaces dynamic content' },
            ],
          },
          {
            title: 'Advanced features',
            subtopics: [
              { key: 'policy-templates', label: 'Policy templates — transform requests/responses without code (set header, rewrite URL, etc.)' },
              { key: 'custom-code-csharp', label: 'Custom code (C# script) — run logic inside the connector for complex transforms' },
              { key: 'dynamic-schema', label: 'Dynamic schema: x-ms-dynamic-schema — response shape varies by input' },
              { key: 'dynamic-values', label: 'Dynamic values: x-ms-dynamic-values — populate dropdowns from an API call' },
              { key: 'connector-certification', label: 'Connector certification process — sharing with organization vs. publishing publicly' },
              { key: 'connector-refs-solutions', label: 'Connection references in solutions — required for ALM-safe connector use' },
            ],
          },
        ],
      },
      {
        key: 'plugins',
        number: 5,
        title: 'Plugin Concepts — Theory',
        sections: [
          {
            title: 'Plugin fundamentals',
            subtopics: [
              { key: 'plugin-definition', label: 'Plugins are .NET assemblies registered on Dataverse message pipeline events' },
              { key: 'pipeline-stages', label: 'Execution pipeline stages: Pre-validation (10), Pre-operation (20), Post-operation (40)' },
              { key: 'sync-vs-async', label: 'Synchronous vs. asynchronous execution — sync blocks the transaction' },
              { key: 'iplugin-interface', label: 'IPlugin interface: implement Execute(IServiceProvider serviceProvider)' },
              { key: 'key-services', label: 'Key services: IOrganizationService, ITracingService, IPluginExecutionContext' },
              { key: 'input-output-params', label: 'InputParameters vs. OutputParameters — read/write to the pipeline message' },
            ],
          },
          {
            title: 'Registration & best practices',
            subtopics: [
              { key: 'plugin-registration-tool', label: 'Plugin Registration Tool (PRT) — register assemblies, steps, and images' },
              { key: 'pre-post-image', label: 'Pre-image vs. post-image — snapshot of record before/after the operation' },
              { key: 'filtering-attributes', label: 'Filtering attributes — only fire the plugin when specific columns change' },
              { key: 'sandbox-mode', label: 'Sandbox (isolation mode) — required for AppSource; limits network/file access' },
              { key: 'avoid-infinite-loops', label: 'Avoid infinite loops: check context.Depth before re-triggering' },
              { key: 'invalid-plugin-exception', label: 'InvalidPluginExecutionException — the correct way to surface an error to the user' },
            ],
          },
        ],
      },
      {
        key: 'advanced-power-fx',
        number: 6,
        title: 'Advanced Power Fx & Component Libraries',
        sections: [
          {
            title: 'Advanced Power Fx',
            subtopics: [
              { key: 'user-defined-functions', label: 'User-defined functions — named reusable formulas defined in App.Formulas' },
              { key: 'named-formulas', label: 'Named formulas — lazily evaluated, no re-computation until dependency changes' },
              { key: 'with-function', label: 'With() — create local immutable bindings to avoid repeated sub-expressions' },
              { key: 'forall-mutations', label: 'ForAll() with mutations — use Patch inside ForAll for batch writes' },
              { key: 'imperative-vs-declarative', label: 'Imperative vs. declarative style — when to use each and trade-offs' },
              { key: 'iferror-iserror', label: 'IfError() / IsError() — handle formula errors gracefully at the expression level' },
            ],
          },
          {
            title: 'Component libraries',
            subtopics: [
              { key: 'component-library-def', label: 'Component library = a standalone app container for reusable canvas components' },
              { key: 'custom-properties', label: 'Custom properties: input (data in) and output (data out) — typed interfaces' },
              { key: 'behavior-properties', label: 'Behavior properties — expose named event handlers (e.g. OnSave) to consumers' },
              { key: 'importing-updating', label: 'Importing and updating a component library — version management workflow' },
              { key: 'difference-from-pcf', label: 'Difference from PCF: component libraries are Power Fx only, no code' },
              { key: 'sharing-library', label: 'Sharing a component library: must be shared separately from the consuming app' },
            ],
          },
        ],
      },
      {
        key: 'json-advanced',
        number: 7,
        title: 'JSON — Parsing, Building & Transforming',
        sections: [
          {
            title: 'In Power Automate',
            subtopics: [
              { key: 'parse-json-schema', label: 'Parse JSON + schema generation — generate from a live sample payload' },
              { key: 'strict-vs-loose', label: 'Schema with additionalProperties: false — strict vs. loose parsing' },
              { key: 'compose-json-expr', label: 'Building JSON with Compose and json() expression' },
              { key: 'select-transform', label: 'Transforming arrays: Select action maps one array shape to another' },
              { key: 'array-functions', label: 'union(), intersection(), concat() on arrays inside expressions' },
              { key: 'nullable-coalesce', label: 'Handling nullable fields: coalesce(triggerBody()?[\'field\'], \'default\')' },
            ],
          },
          {
            title: 'In Power Apps & APIs',
            subtopics: [
              { key: 'parsejson-powerfx', label: 'ParseJSON() in Power Fx — returns an untyped object, must cast each field' },
              { key: 'iterate-json-array', label: 'Iterating a JSON array: wrap in Table() or use ForAll(ParseJSON(...))' },
              { key: 'json-serialize', label: 'JSON(record, JSONFormat.Compact) — serialize for HTTP body or flow input' },
              { key: 'web-api-responses', label: 'Dataverse Web API responses are JSON — parse value array for collections' },
              { key: 'odata-annotations', label: 'OData annotations in responses: @odata.etag, _fieldname_value lookups' },
              { key: 'escape-encoding', label: 'Escape characters and encoding — EncodeUrl() vs. raw JSON string' },
            ],
          },
        ],
      },
      {
        key: 'testing-debugging',
        number: 8,
        title: 'Testing & Debugging Strategies',
        sections: [
          {
            title: 'Canvas app debugging',
            subtopics: [
              { key: 'monitor-tool', label: 'Monitor tool — inspect formula execution, connector calls, and errors in real time' },
              { key: 'error-overlay', label: 'Power Apps Studio error overlay — red error indicators and formula bar validation' },
              { key: 'test-studio', label: 'Test Studio — record and replay user interactions as automated test cases' },
              { key: 'notify-debug', label: 'Using Notify() and Label controls as debug output during development' },
              { key: 'app-checker', label: 'App checker — performance and formula warnings before publishing' },
            ],
          },
          {
            title: 'Flow & plugin debugging',
            subtopics: [
              { key: 'flow-run-history', label: 'Flow run history — inspect input/output of each action, resubmit failed runs' },
              { key: 'compose-checkpoints', label: 'Compose actions as checkpoints — surface intermediate values for inspection' },
              { key: 'plugin-trace-log', label: 'Plugin Trace Log — read ITracingService.Trace() output in Power Platform admin center' },
              { key: 'prt-debugger', label: 'Plugin Registration Tool — step into plugin execution with the debugger (attach to process)' },
              { key: 'pcf-test-harness', label: 'PCF test harness (npm start watch) — live reload component in isolation' },
              { key: 'devtools-fiddler', label: 'Fiddler / browser DevTools — inspect raw HTTP for Web API and connector calls' },
            ],
          },
        ],
      },
      {
        key: 'performance-delegation',
        number: 9,
        title: 'Performance & Delegation Deep-Dives',
        sections: [
          {
            title: 'Canvas app performance',
            subtopics: [
              { key: 'concurrent-function', label: 'Concurrent() — run independent data calls in parallel, not sequentially' },
              { key: 'onstart-vs-formulas', label: 'OnStart vs. App.Formulas — prefer named formulas, they don\'t block app load' },
              { key: 'lazy-load', label: 'Reduce OnStart work: lazy-load data on first screen visit instead' },
              { key: 'gallery-performance', label: 'Gallery performance: avoid complex nested formulas in Items property' },
              { key: 'delegation-limits', label: 'Delegation limits: 500 default row limit, max 2000 — design data shape accordingly' },
              { key: 'delegable-functions', label: 'Delegable functions for Dataverse: Filter, Sort, Search (all columns indexed)' },
              { key: 'non-delegable-avoid', label: 'Non-delegable functions to avoid at scale: CountIf, First with sort, Search on SharePoint' },
            ],
          },
          {
            title: 'Flow & plugin performance',
            subtopics: [
              { key: 'flow-throttling', label: 'Flow throttling — understand per-connector and per-tenant API limits' },
              { key: 'batching', label: 'Batching: use $batch endpoint or Dataverse connector batch actions to reduce calls' },
              { key: 'apply-each-concurrency', label: 'Apply to each concurrency — increase degree of parallelism carefully (race conditions)' },
              { key: 'plugin-time-limit', label: 'Plugin execution time limit: 2 minutes for sync, avoid long-running operations' },
              { key: 'early-vs-late-bound', label: 'Use early-bound vs. late-bound entities in plugins — early-bound reduces runtime errors' },
              { key: 'retrieve-column-set', label: 'Retrieve only needed columns — always pass a ColumnSet, never retrieve all' },
              { key: 'async-plugins', label: 'Async plugins for post-operation work that doesn\'t need to block the user' },
            ],
          },
        ],
      },
    ],
  },
};

export function getModuleSubtopics(track: TrackKey, moduleKey: string): SubTopic[] {
  const module = CURRICULUM[track]?.modules.find(m => m.key === moduleKey);
  if (!module) return [];
  return module.sections.flatMap(s => s.subtopics);
}

export function getTotalSubtopics(track: TrackKey, moduleKey: string): number {
  return getModuleSubtopics(track, moduleKey).length;
}
