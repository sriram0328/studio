# How to Push This Project to GitHub

This guide provides the step-by-step commands to upload your project from your local computer to a new GitHub repository.

### Prerequisites

1.  You have downloaded this project from Firebase Studio to your computer.
2.  You have [Git](https://git-scm.com/downloads) installed on your computer.

---

### Step 1: Create a New Repository on GitHub.com

1.  Log in to your GitHub account.
2.  Click the `+` icon in the top-right and select **New repository**.
3.  Name your repository (e.g., `sahayak-ai-app`).
4.  Choose if you want it to be **Public** or **Private**.
5.  **Important:** Do **NOT** check any boxes to add a `README`, `.gitignore`, or `license`. Your project already has these.
6.  Click **Create repository**.

---

### Step 2: Use Your Terminal to Upload the Files

After creating the repository, GitHub will show you a page with some commands. You will use the commands listed under "...or push an existing repository from the command line".

Open your terminal or command prompt, navigate into your downloaded project folder, and run these commands one by one:

1.  **Initialize Git in your project folder:**
    ```bash
    git init
    ```

2.  **Add all the project files to be tracked by Git:**
    ```bash
    git add .
    ```

3.  **Create the first "commit" (a snapshot of your code):**
    ```bash
    git commit -m "Initial commit of Sahayak.AI project"
    ```

4.  **Set the main branch name:**
    ```bash
    git branch -M main
    ```

5.  **Connect your local project to the GitHub repository you created.**
    *Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual details.*
    ```bash
    git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
    ```

6.  **Push (upload) your code to GitHub:**
    ```bash
    git push -u origin main
    ```

After the last command finishes, refresh your GitHub repository page. All of your project files will now be there.
