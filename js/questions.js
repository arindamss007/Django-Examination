const questions = [

{
    id: 1,
    question: "What is Django?",
    options: [
        "Framework",
        "Database",
        "Browser",
        "IDE"
    ],
    answer: "Framework"
},

{
    id: 2,
    question: "Django is written in which language?",
    options: [
        "Java",
        "Python",
        "PHP",
        "C#"
    ],
    answer: "Python"
},

{
    id: 3,
    question: "Who developed Django?",
    options: [
        "Microsoft",
        "Google",
        "Django Software Foundation",
        "Oracle"
    ],
    answer: "Django Software Foundation"
},

{
    id: 4,
    question: "Which command creates a new Django project?",
    options: [
        "django-admin startproject",
        "django createproject",
        "python createproject",
        "django-admin newproject"
    ],
    answer: "django-admin startproject"
},

{
    id: 5,
    question: "Which file contains Django project settings?",
    options: [
        "views.py",
        "urls.py",
        "settings.py",
        "models.py"
    ],
    answer: "settings.py"
},

{
    id: 6,
    question: "Which command starts the development server?",
    options: [
        "python manage.py runserver",
        "django run",
        "python server.py",
        "manage.py start"
    ],
    answer: "python manage.py runserver"
},

{
    id: 7,
    question: "Which file handles URL routing?",
    options: [
        "models.py",
        "admin.py",
        "urls.py",
        "apps.py"
    ],
    answer: "urls.py"
},

{
    id: 8,
    question: "Which architecture pattern does Django follow?",
    options: [
        "MVC",
        "MVT",
        "MVVM",
        "Three Tier"
    ],
    answer: "MVT"
},

{
    id: 9,
    question: "What does MVT stand for?",
    options: [
        "Model View Template",
        "Model Virtual Template",
        "Module View Table",
        "Main View Template"
    ],
    answer: "Model View Template"
},

{
    id: 10,
    question: "Which command creates a Django app?",
    options: [
        "python manage.py startapp",
        "django-admin createapp",
        "python createapp",
        "django startapp"
    ],
    answer: "python manage.py startapp"
},

{
    id: 11,
    question: "Which file defines database models?",
    options: [
        "views.py",
        "models.py",
        "forms.py",
        "urls.py"
    ],
    answer: "models.py"
},

{
    id: 12,
    question: "Which ORM does Django use?",
    options: [
        "Hibernate",
        "Entity Framework",
        "Django ORM",
        "SQLAlchemy"
    ],
    answer: "Django ORM"
},

{
    id: 13,
    question: "What is the default database in Django?",
    options: [
        "MySQL",
        "PostgreSQL",
        "SQLite",
        "MongoDB"
    ],
    answer: "SQLite"
},

{
    id: 14,
    question: "Which command creates migration files?",
    options: [
        "python manage.py makemigrations",
        "python manage.py migrate",
        "python manage.py migration",
        "python manage.py create"
    ],
    answer: "python manage.py makemigrations"
},

{
    id: 15,
    question: "Which command applies migrations?",
    options: [
        "python manage.py makemigrations",
        "python manage.py migrate",
        "python manage.py syncdb",
        "python manage.py update"
    ],
    answer: "python manage.py migrate"
},

{
    id: 16,
    question: "Which file contains view functions?",
    options: [
        "views.py",
        "urls.py",
        "models.py",
        "apps.py"
    ],
    answer: "views.py"
},

{
    id: 17,
    question: "What is a Django Template?",
    options: [
        "Database",
        "Frontend HTML File",
        "Server",
        "API"
    ],
    answer: "Frontend HTML File"
},

{
    id: 18,
    question: "Which tag is used for loops in Django templates?",
    options: [
        "{% loop %}",
        "{% for %}",
        "{% iterate %}",
        "{% repeat %}"
    ],
    answer: "{% for %}"
},

{
    id: 19,
    question: "Which tag is used for conditions in templates?",
    options: [
        "{% if %}",
        "{% when %}",
        "{% condition %}",
        "{% switch %}"
    ],
    answer: "{% if %}"
},

{
    id: 20,
    question: "Which command creates a superuser?",
    options: [
        "python manage.py createsuperuser",
        "python manage.py superuser",
        "python manage.py admin",
        "python manage.py createadmin"
    ],
    answer: "python manage.py createsuperuser"
},

{
    id: 21,
    question: "Which URL provides access to Django Admin?",
    options: [
        "/admin/",
        "/dashboard/",
        "/panel/",
        "/manage/"
    ],
    answer: "/admin/"
},

{
    id: 22,
    question: "Which file registers models for admin panel?",
    options: [
        "views.py",
        "urls.py",
        "admin.py",
        "forms.py"
    ],
    answer: "admin.py"
},

{
    id: 23,
    question: "Which method retrieves all records from a model?",
    options: [
        "get()",
        "all()",
        "filter()",
        "find()"
    ],
    answer: "all()"
},

{
    id: 24,
    question: "Which method retrieves a single object?",
    options: [
        "all()",
        "filter()",
        "get()",
        "select()"
    ],
    answer: "get()"
},

{
    id: 25,
    question: "Which method is used to filter records?",
    options: [
        "all()",
        "filter()",
        "fetch()",
        "query()"
    ],
    answer: "filter()"
},

{
    id: 26,
    question: "Which function is used to render a template in Django?",
    options: [
        "render()",
        "display()",
        "template()",
        "response()"
    ],
    answer: "render()"
},

{
    id: 27,
    question: "Which class is returned by most Django views?",
    options: [
        "HttpResponse",
        "JsonObject",
        "TemplateResponse",
        "ViewResponse"
    ],
    answer: "HttpResponse"
},

{
    id: 28,
    question: "Which module contains HttpResponse?",
    options: [
        "django.http",
        "django.views",
        "django.shortcuts",
        "django.response"
    ],
    answer: "django.http"
},

{
    id: 29,
    question: "What is the purpose of Django Forms?",
    options: [
        "Database Management",
        "Input Validation",
        "URL Routing",
        "Caching"
    ],
    answer: "Input Validation"
},

{
    id: 30,
    question: "Which file commonly contains form classes?",
    options: [
        "models.py",
        "views.py",
        "forms.py",
        "apps.py"
    ],
    answer: "forms.py"
},

{
    id: 31,
    question: "Which Django shortcut redirects users to another URL?",
    options: [
        "redirect()",
        "move()",
        "transfer()",
        "navigate()"
    ],
    answer: "redirect()"
},

{
    id: 32,
    question: "What is a QuerySet in Django?",
    options: [
        "A Database",
        "A Collection of Database Queries",
        "A Template",
        "A Form"
    ],
    answer: "A Collection of Database Queries"
},

{
    id: 33,
    question: "Which method counts records in a QuerySet?",
    options: [
        "size()",
        "count()",
        "length()",
        "total()"
    ],
    answer: "count()"
},

{
    id: 34,
    question: "Which method checks whether records exist in a QuerySet?",
    options: [
        "exists()",
        "present()",
        "available()",
        "find()"
    ],
    answer: "exists()"
},

{
    id: 35,
    question: "What does ForeignKey represent?",
    options: [
        "One-to-One Relationship",
        "Many-to-Many Relationship",
        "Many-to-One Relationship",
        "No Relationship"
    ],
    answer: "Many-to-One Relationship"
},

{
    id: 36,
    question: "Which field defines a one-to-one relationship?",
    options: [
        "ForeignKey",
        "OneToOneField",
        "ManyToManyField",
        "RelationshipField"
    ],
    answer: "OneToOneField"
},

{
    id: 37,
    question: "Which field defines a many-to-many relationship?",
    options: [
        "ForeignKey",
        "OneToOneField",
        "ManyToManyField",
        "MultiField"
    ],
    answer: "ManyToManyField"
},

{
    id: 38,
    question: "Which model field stores email addresses?",
    options: [
        "TextField",
        "EmailField",
        "CharField",
        "MailField"
    ],
    answer: "EmailField"
},

{
    id: 39,
    question: "Which model field is used for large text content?",
    options: [
        "CharField",
        "TextField",
        "StringField",
        "LongField"
    ],
    answer: "TextField"
},

{
    id: 40,
    question: "Which field automatically stores the creation date?",
    options: [
        "DateField",
        "DateTimeField",
        "auto_now_add",
        "auto_now"
    ],
    answer: "auto_now_add"
},

{
    id: 41,
    question: "Which field automatically updates on every save?",
    options: [
        "auto_now",
        "auto_now_add",
        "DateField",
        "TimeField"
    ],
    answer: "auto_now"
},

{
    id: 42,
    question: "Which decorator restricts access to authenticated users?",
    options: [
        "@admin_required",
        "@staff_required",
        "@login_required",
        "@auth_required"
    ],
    answer: "@login_required"
},

{
    id: 43,
    question: "Which Django app handles authentication?",
    options: [
        "django.contrib.auth",
        "django.contrib.admin",
        "django.contrib.forms",
        "django.contrib.login"
    ],
    answer: "django.contrib.auth"
},

{
    id: 44,
    question: "Which template variable represents the current logged-in user?",
    options: [
        "current_user",
        "logged_user",
        "user",
        "request_user"
    ],
    answer: "user"
},

{
    id: 45,
    question: "What is the purpose of static files in Django?",
    options: [
        "Store Database Records",
        "Store CSS, JS, and Images",
        "Handle URLs",
        "Create Views"
    ],
    answer: "Store CSS, JS, and Images"
},

{
    id: 46,
    question: "Which template tag loads static files?",
    options: [
        "{% load files %}",
        "{% load static %}",
        "{% include static %}",
        "{% staticload %}"
    ],
    answer: "{% load static %}"
},

{
    id: 47,
    question: "Which setting specifies the URL for static files?",
    options: [
        "MEDIA_URL",
        "STATIC_URL",
        "FILES_URL",
        "STATIC_ROOT"
    ],
    answer: "STATIC_URL"
},

{
    id: 48,
    question: "Which setting specifies the directory where collected static files are stored?",
    options: [
        "STATICFILES_DIRS",
        "STATIC_ROOT",
        "STATIC_URL",
        "MEDIA_ROOT"
    ],
    answer: "STATIC_ROOT"
},

{
    id: 49,
    question: "Which command collects static files into one location?",
    options: [
        "python manage.py collectstatic",
        "python manage.py static",
        "python manage.py gatherstatic",
        "python manage.py buildstatic"
    ],
    answer: "python manage.py collectstatic"
},

{
    id: 50,
    question: "What is the purpose of Django Middleware?",
    options: [
        "Handle Requests and Responses Globally",
        "Manage Templates",
        "Create Models",
        "Run Migrations"
    ],
    answer: "Handle Requests and Responses Globally"
},

{
    id: 51,
    question: "What is the purpose of Django Signals?",
    options: [
        "Database Backup",
        "Allow Actions on Specific Events",
        "Template Rendering",
        "URL Mapping"
    ],
    answer: "Allow Actions on Specific Events"
},

{
    id: 52,
    question: "Which module contains Django Signals?",
    options: [
        "django.dispatch",
        "django.signals",
        "django.events",
        "django.hooks"
    ],
    answer: "django.dispatch"
},

{
    id: 53,
    question: "Which signal is triggered after a model instance is saved?",
    options: [
        "pre_save",
        "post_save",
        "pre_delete",
        "post_migrate"
    ],
    answer: "post_save"
},

{
    id: 54,
    question: "Which signal is triggered before a model instance is saved?",
    options: [
        "pre_save",
        "post_save",
        "pre_delete",
        "post_delete"
    ],
    answer: "pre_save"
},

{
    id: 55,
    question: "What is the purpose of Django Class-Based Views (CBVs)?",
    options: [
        "Simplify Reusable View Logic",
        "Manage Databases",
        "Create Templates",
        "Handle Static Files"
    ],
    answer: "Simplify Reusable View Logic"
},

{
    id: 56,
    question: "Which generic view displays a list of objects?",
    options: [
        "CreateView",
        "DetailView",
        "ListView",
        "UpdateView"
    ],
    answer: "ListView"
},

{
    id: 57,
    question: "Which generic view displays details of a single object?",
    options: [
        "DetailView",
        "ListView",
        "DeleteView",
        "FormView"
    ],
    answer: "DetailView"
},

{
    id: 58,
    question: "Which generic view is used to create objects?",
    options: [
        "UpdateView",
        "CreateView",
        "ListView",
        "DeleteView"
    ],
    answer: "CreateView"
},

{
    id: 59,
    question: "Which generic view is used to update objects?",
    options: [
        "UpdateView",
        "CreateView",
        "DetailView",
        "ListView"
    ],
    answer: "UpdateView"
},

{
    id: 60,
    question: "Which generic view is used to delete objects?",
    options: [
        "DeleteView",
        "CreateView",
        "UpdateView",
        "FormView"
    ],
    answer: "DeleteView"
},

{
    id: 61,
    question: "What is the purpose of Django Context Processors?",
    options: [
        "Add Variables to All Templates",
        "Create URLs",
        "Manage Models",
        "Handle Signals"
    ],
    answer: "Add Variables to All Templates"
},

{
    id: 62,
    question: "Which function is commonly used to return JSON responses?",
    options: [
        "HttpResponse",
        "JsonResponse",
        "ResponseJson",
        "APIResponse"
    ],
    answer: "JsonResponse"
},

{
    id: 63,
    question: "What is Django REST Framework primarily used for?",
    options: [
        "Machine Learning",
        "Building APIs",
        "Template Rendering",
        "Database Optimization"
    ],
    answer: "Building APIs"
},

{
    id: 64,
    question: "Which command creates migrations based on model changes?",
    options: [
        "migrate",
        "makemigrations",
        "sqlmigrate",
        "showmigrations"
    ],
    answer: "makemigrations"
},

{
    id: 65,
    question: "Which command displays SQL generated by a migration?",
    options: [
        "showmigrations",
        "dbshell",
        "sqlmigrate",
        "inspectdb"
    ],
    answer: "sqlmigrate"
},

{
    id: 66,
    question: "What is the purpose of Django's cache framework?",
    options: [
        "Improve Performance",
        "Create Models",
        "Manage URLs",
        "Handle Forms"
    ],
    answer: "Improve Performance"
},

{
    id: 67,
    question: "Which cache backend stores data in memory on a single server?",
    options: [
        "Database Cache",
        "File-Based Cache",
        "LocMemCache",
        "Redis Cache"
    ],
    answer: "LocMemCache"
},

{
    id: 68,
    question: "Which ORM method retrieves related objects efficiently using SQL JOINs?",
    options: [
        "prefetch_related()",
        "select_related()",
        "join_related()",
        "fetch_related()"
    ],
    answer: "select_related()"
},

{
    id: 69,
    question: "Which ORM method is commonly used for Many-to-Many optimization?",
    options: [
        "select_related()",
        "prefetch_related()",
        "optimize_related()",
        "load_related()"
    ],
    answer: "prefetch_related()"
},

{
    id: 70,
    question: "What is the purpose of Django Sessions?",
    options: [
        "Store User-Specific Data Across Requests",
        "Manage Templates",
        "Create Models",
        "Handle URLs"
    ],
    answer: "Store User-Specific Data Across Requests"
},

{
    id: 71,
    question: "Where are sessions stored by default in Django?",
    options: [
        "Cookies",
        "Database",
        "Redis",
        "Memory"
    ],
    answer: "Database"
},

{
    id: 72,
    question: "What is CSRF protection used for?",
    options: [
        "Prevent SQL Injection",
        "Prevent Cross-Site Request Forgery",
        "Prevent XSS",
        "Prevent Brute Force Attacks"
    ],
    answer: "Prevent Cross-Site Request Forgery"
},

{
    id: 73,
    question: "Which template tag inserts a CSRF token in forms?",
    options: [
        "{% csrf %}",
        "{% token %}",
        "{% csrf_token %}",
        "{% security_token %}"
    ],
    answer: "{% csrf_token %}"
},

{
    id: 74,
    question: "Which Django security feature automatically escapes template variables?",
    options: [
        "Auto Escaping",
        "Encryption",
        "Middleware Protection",
        "Tokenization"
    ],
    answer: "Auto Escaping"
},

{
    id: 75,
    question: "Which command is used to inspect an existing database and generate models?",
    options: [
        "dbshell",
        "showmigrations",
        "inspectdb",
        "makemodels"
    ],
    answer: "inspectdb"
},

{
    id: 76,
    question: "Which ORM method is used to perform aggregate calculations?",
    options: [
        "aggregate()",
        "calculate()",
        "annotate()",
        "summarize()"
    ],
    answer: "aggregate()"
},

{
    id: 77,
    question: "Which ORM method adds calculated fields to each object in a QuerySet?",
    options: [
        "aggregate()",
        "annotate()",
        "calculate()",
        "extend()"
    ],
    answer: "annotate()"
},

{
    id: 78,
    question: "What is the purpose of database indexing in Django?",
    options: [
        "Increase Storage",
        "Improve Query Performance",
        "Reduce Security",
        "Create Migrations"
    ],
    answer: "Improve Query Performance"
},

{
    id: 79,
    question: "Which Meta option is used to define database indexes?",
    options: [
        "ordering",
        "constraints",
        "indexes",
        "permissions"
    ],
    answer: "indexes"
},

{
    id: 80,
    question: "Which Django feature helps prevent SQL Injection attacks?",
    options: [
        "Django ORM",
        "Templates",
        "Middleware",
        "Signals"
    ],
    answer: "Django ORM"
},

{
    id: 81,
    question: "What is the purpose of Django Middleware?",
    options: [
        "Process Requests and Responses",
        "Create Models",
        "Generate Templates",
        "Manage Databases"
    ],
    answer: "Process Requests and Responses"
},

{
    id: 82,
    question: "Which middleware is responsible for user authentication?",
    options: [
        "SessionMiddleware",
        "AuthenticationMiddleware",
        "SecurityMiddleware",
        "CommonMiddleware"
    ],
    answer: "AuthenticationMiddleware"
},

{
    id: 83,
    question: "Which Django setting helps prevent clickjacking attacks?",
    options: [
        "SECURE_SSL_REDIRECT",
        "X_FRAME_OPTIONS",
        "CSRF_COOKIE_SECURE",
        "SESSION_COOKIE_SECURE"
    ],
    answer: "X_FRAME_OPTIONS"
},

{
    id: 84,
    question: "Which setting forces Django to redirect HTTP traffic to HTTPS?",
    options: [
        "CSRF_COOKIE_SECURE",
        "SESSION_COOKIE_SECURE",
        "SECURE_SSL_REDIRECT",
        "ALLOWED_HOSTS"
    ],
    answer: "SECURE_SSL_REDIRECT"
},

{
    id: 85,
    question: "Which command checks a Django project for deployment issues?",
    options: [
        "python manage.py validate",
        "python manage.py check --deploy",
        "python manage.py audit",
        "python manage.py deploy"
    ],
    answer: "python manage.py check --deploy"
},

{
    id: 86,
    question: "What is WSGI in Django?",
    options: [
        "Database Engine",
        "Web Server Gateway Interface",
        "Web Security Gateway Interface",
        "Widget Service Gateway Interface"
    ],
    answer: "Web Server Gateway Interface"
},

{
    id: 87,
    question: "What is ASGI in Django?",
    options: [
        "Asynchronous Server Gateway Interface",
        "Advanced Security Gateway Interface",
        "Application Service Gateway Interface",
        "Async Service Generator Interface"
    ],
    answer: "Asynchronous Server Gateway Interface"
},

{
    id: 88,
    question: "Which file contains WSGI configuration?",
    options: [
        "settings.py",
        "urls.py",
        "wsgi.py",
        "apps.py"
    ],
    answer: "wsgi.py"
},

{
    id: 89,
    question: "Which file contains ASGI configuration?",
    options: [
        "settings.py",
        "urls.py",
        "asgi.py",
        "views.py"
    ],
    answer: "asgi.py"
},

{
    id: 90,
    question: "Which web server is commonly used with Django in production?",
    options: [
        "Gunicorn",
        "SQLite",
        "Tkinter",
        "PyCharm"
    ],
    answer: "Gunicorn"
},

{
    id: 91,
    question: "Which reverse proxy server is commonly used with Django?",
    options: [
        "Apache Maven",
        "Nginx",
        "SQLite",
        "Redis"
    ],
    answer: "Nginx"
},

{
    id: 92,
    question: "What is Django REST Framework Serializer used for?",
    options: [
        "Converting Complex Data Types to JSON",
        "Database Backup",
        "Template Rendering",
        "URL Routing"
    ],
    answer: "Converting Complex Data Types to JSON"
},

{
    id: 93,
    question: "Which DRF class is commonly used to create API endpoints?",
    options: [
        "APIView",
        "TemplateView",
        "FormView",
        "DetailView"
    ],
    answer: "APIView"
},

{
    id: 94,
    question: "Which DRF ViewSet provides CRUD operations automatically?",
    options: [
        "APIView",
        "BaseView",
        "ModelViewSet",
        "FormView"
    ],
    answer: "ModelViewSet"
},

{
    id: 95,
    question: "Which DRF authentication method uses tokens?",
    options: [
        "SessionAuthentication",
        "BasicAuthentication",
        "TokenAuthentication",
        "FormAuthentication"
    ],
    answer: "TokenAuthentication"
},

{
    id: 96,
    question: "What is the primary benefit of using Redis with Django?",
    options: [
        "Template Rendering",
        "Caching and Fast Data Storage",
        "Migration Generation",
        "Form Validation"
    ],
    answer: "Caching and Fast Data Storage"
},

{
    id: 97,
    question: "Which Django feature allows background task execution through integrations like Celery?",
    options: [
        "Middleware",
        "Signals",
        "Task Queues",
        "Templates"
    ],
    answer: "Task Queues"
},

{
    id: 98,
    question: "Which ORM method locks selected rows until the end of a transaction?",
    options: [
        "select_related()",
        "prefetch_related()",
        "select_for_update()",
        "lock_rows()"
    ],
    answer: "select_for_update()"
},

{
    id: 99,
    question: "Which Django transaction function ensures atomic database operations?",
    options: [
        "transaction.atomic()",
        "transaction.lock()",
        "transaction.begin()",
        "transaction.commit_all()"
    ],
    answer: "transaction.atomic()"
},

{
    id: 100,
    question: "What is the main advantage of Django for large-scale web applications?",
    options: [
        "Built-in Security, Scalability, and Rapid Development",
        "Only Frontend Development",
        "Only Database Management",
        "No Configuration Required"
    ],
    answer: "Built-in Security, Scalability, and Rapid Development"
}

];