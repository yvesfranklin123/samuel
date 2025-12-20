import SiteSettingsForm from "@/components/panel-admin/settings/SiteSettingsForm";

export default function SettingsTwoPage() {
    return (
        <section className="content-main">
            <div className="content-header">
                <h2 className="content-title">Site settings</h2>
            </div>
            <SiteSettingsForm />
        </section>
    );
}