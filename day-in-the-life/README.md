# Day in the Life Simulation (Firebase version)

A personal-finance simulation: students roll for a career and a city, research a salary, build a monthly budget of needs and wants, then reflect. This is the Firebase version of the Google Apps Script app. Instead of Google Sheets, it saves everything in Firestore, the same database the leaderboards use.

- `index.html`: the student page, at `sams-history.web.app/day-in-the-life/`
- `teacher/index.html`: the teacher page, at `sams-history.web.app/day-in-the-life/teacher/`
- `ditl.js`: the database code shared by both pages (it does the job Code.gs used to do)

Everyone signs in with Google. Students enter a class code once, and the page remembers it.

**Owner:** `mbrower@cvcaroyals.org`. The owner sees every class and is the only one who can approve other teachers (Teachers tab). Approved teachers can make their own class codes and see only those classes.

What changed from the Apps Script version:
- There are no spreadsheets. Each class's roster, student details, fix-it tools and gradebook are on the teacher page. The **Gradebook** tab has a **Download CSV** button for Excel, Google Sheets or Canvas.
- Students sign in with a "Sign in with Google" button instead of being signed in automatically.
- Work saved in the Apps Script version doesn't carry over, so switch between units rather than in the middle of one.

## One-time setup in the Firebase console

### 1. Turn on Google sign-in

Firebase console → **Build → Authentication → Get started → Sign-in method → Google → Enable**. Pick your email as the support email and click **Save**.

`sams-history.web.app` is already on the list of approved addresses (Authentication → Settings → Authorized domains), so there's nothing to add there.

### 2. Add the database rules

Firebase console → **Firestore Database → Rules**. Paste the block below inside `match /databases/{database}/documents { ... }`, next to the rules for the other games. The owner is `mbrower@cvcaroyals.org`. If that ever changes, change it here and in `OWNER` at the top of `ditl.js`. Then click **Publish**.

```
    // ===== Day in the Life Simulation =====
    function ditlSignedIn() {
      return request.auth != null && request.auth.token.email is string
          && request.auth.token.email_verified == true;
    }
    function ditlEmail() { return request.auth.token.email.lower(); }
    function ditlOwner() { return ditlSignedIn() && ditlEmail() == 'mbrower@cvcaroyals.org'; }
    function ditlTeacher() {
      return ditlOwner() || (ditlSignedIn() && exists(/databases/$(database)/documents/ditlTeachers/$(ditlEmail())));
    }
    function ditlMe(email) { return ditlSignedIn() && ditlEmail() == email; }
    // The owner can use every class; other teachers only the classes they created.
    function ditlClassTeacher(code) {
      return ditlOwner() || (ditlTeacher()
          && get(/databases/$(database)/documents/ditlClasses/$(code)).data.createdBy == ditlEmail());
    }
    function ditlJoined(code) {
      let m = /databases/$(database)/documents/ditlMembers/$(ditlEmail());
      return exists(m) && get(m).data.codes.hasAny([code]);
    }
    function ditlJoinOK(email) {
      let d = request.resource.data;
      let before = resource == null ? [] : resource.data.get('codes', []);
      let cls = /databases/$(database)/documents/ditlClasses/$(d.code);
      return d.email == email && d.code is string && d.codes is list && d.codes.size() <= 50
          && d.codes.hasAll(before) && d.codes.hasAny([d.code])
          && d.codes.toSet().difference(before.toSet()).hasOnly([d.code].toSet())
          && exists(cls)
          && (before.hasAny([d.code]) || get(cls).data.status == 'Open');
    }
    function ditlStudentWrite(email) {
      let d = request.resource.data;
      return d.email == email && d.state is string && d.state.size() <= 300000
          && d.keys().hasOnly(['email', 'last', 'first', 'period', 'currentStep', 'state', 'score',
                               'reflection', 'updated', 'seenEpoch', 'epoch', 'teacher']);
    }
    function ditlGranted(code, email, base) {
      let p = /databases/$(database)/documents/ditlClasses/$(code)/students/$(email);
      return exists(p) ? get(p).data.get('teacher', {}).get('extraRolls', {}).get(base, 0) : 0;
    }
    function ditlRollOK(code, email, key) {
      let parts = key.split('#');
      let v = request.resource.data.values;
      return parts[0] in ['career', 'city', 'roommates', 'usedCar', 'debt', 'furniture', 'clothing', 'invest']
          && v is list && v.size() >= 1 && v.size() <= 3
          && (parts.size() == 1
              || (parts.size() == 2 && parts[1].matches('[2-9]|[1-9][0-9]')
                  && int(parts[1]) <= 1 + ditlGranted(code, email, parts[0])));
    }

    match /ditlConfig/{id} {
      allow read: if ditlSignedIn();
      allow write: if ditlTeacher();
    }
    match /ditlTeachers/{email} {
      allow get: if ditlMe(email) || ditlTeacher();
      allow list: if ditlTeacher();
      allow write: if ditlOwner();
    }
    match /ditlMembers/{email} {
      allow get: if ditlMe(email) || ditlTeacher();
      allow list: if ditlTeacher();
      allow create, update: if ditlMe(email) && ditlJoinOK(email);
      allow delete: if ditlTeacher();
    }
    match /ditlClasses/{code} {
      allow get: if ditlSignedIn();
      allow list: if ditlTeacher();
      allow create: if ditlTeacher() && request.resource.data.code == code
                    && request.resource.data.createdBy == ditlEmail()
                    && request.resource.data.status in ['Open', 'Closed'];
      allow update: if ditlClassTeacher(code)
                    && request.resource.data.diff(resource.data).affectedKeys().hasOnly(['status', 'name'])
                    && request.resource.data.status in ['Open', 'Closed'];
      allow delete: if false;

      match /students/{email} {
        allow get: if ditlMe(email) || ditlClassTeacher(code);
        allow list: if ditlClassTeacher(code);
        allow create: if ditlMe(email) && ditlJoined(code) && ditlStudentWrite(email)
                      && !('teacher' in request.resource.data)
                      && request.resource.data.get('epoch', 0) == 0;
        // A student's save is refused if a teacher changed the work after the student's page loaded.
        allow update: if (ditlMe(email) && ditlStudentWrite(email)
                          && request.resource.data.get('epoch', 0) == resource.data.get('epoch', 0)
                          && request.resource.data.get('teacher', null) == resource.data.get('teacher', null)
                          && request.resource.data.get('seenEpoch', 0) >= resource.data.get('epoch', 0))
                      || ditlClassTeacher(code);
        allow delete: if ditlClassTeacher(code);

        match /rolls/{key} {
          allow read: if ditlMe(email) || ditlClassTeacher(code);
          allow create: if ditlMe(email) && ditlJoined(code) && ditlRollOK(code, email, key);
          allow update: if false;
          allow delete: if ditlClassTeacher(code);
        }
      }
      match /log/{id} {
        allow read, create: if ditlClassTeacher(code);
        allow update, delete: if false;
      }
    }
```

What the rules do:
- Students can read and change only their own work, and only in a class they joined. A class must be **Open** to join it.
- Each dice roll can be saved once and never changed, so reloading the page can't re-roll. Students can't give themselves extra rolls or approve their own salary; only a teacher can do that.
- Only approved teachers can see a roster, reflections or gradebook, and only for the classes they created. The owner sees every class. Only the owner can approve other teachers.

## If students see "Access blocked"

School Google accounts usually can't sign into an app the district hasn't approved, especially for students under 18. If students get an "Access blocked" or "admin hasn't configured this app" message, ask IT to trust the app in the Google Admin console (**Security → Access and data control → API controls → Manage third-party app access → Configure new app**). They'll need the app's **OAuth client ID**. You can find it in the Google Cloud console for the `sams-history` project, under **APIs & Services → Credentials**, listed as "Web client (auto created by Google Service)".

Teacher accounts are usually not blocked, so you can set up and test the teacher page while you wait.

## Before the first class

1. The owner opens `sams-history.web.app/day-in-the-life/teacher/`, signs in, and makes a class code on the **Class codes** tab.
2. Sign in to the student page with a student test account (or ask one student to try it). Join with the code, roll the career dice, then reload. The roll should stay the same.
3. Check that the student shows up on the teacher page's **Students** tab within a few seconds.

## Free-plan limits

The free Spark plan allows 50,000 database reads and 20,000 writes a day, shared by every game on the site. To stay well inside that, the student page saves a few seconds after a student stops typing, but no more than about three times a minute; finishing a step, rolling dice or leaving the page saves right away. Each save is a single write. The teacher roster stays connected and reads only the students whose work changed. A full day of classes uses roughly a tenth to a half of the daily limits. If the limit is ever reached, saving pauses until midnight Pacific time and the page keeps retrying.
